import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { getAdminToken } from "@/lib/adminSession";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  RefreshCw, 
  Thermometer, 
  Flame, 
  Snowflake, 
  Wind, 
  Droplets,
  Loader2,
  AlertCircle,
  Lock,
  ChevronDown,
  Settings,
  History,
  Power,
  PowerOff,
  AlertTriangle,
  Timer,
  CheckCircle2,
  GraduationCap,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  ThermometerSun,
  RotateCcw,
  CalendarCheck,
  RefreshCcw,
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import HeatPumpHistory from "./HeatPumpHistory";
import VaneRecoverySettings, { type VaneSettingsDevice, type VaneSettingField } from "./VaneRecoverySettings";

type OperatingState = 'HEATING' | 'COOLING' | 'DEFROST' | 'IDLE' | 'OFF' | 'ERROR' | 'UNKNOWN';
type EfficiencyStatus = 'SUFFICIENT' | 'MARGINAL' | 'INSUFFICIENT' | 'LEARNING' | 'UNKNOWN';

interface HeatPumpDevice extends VaneSettingsDevice {
  deviceId: number;
  deviceName: string;
  buildingId: number;
  roomTemperature: number;
  setTemperature: number;
  outdoorTemperature: number | null;
  actualOutdoorTemperature: number | null; // Open-Meteo temperature for Levi
  power: boolean;
  operationMode: string;
  operationModeId: number;
  lastCommunication: string;
  fanSpeed: number;
  numberOfFanSpeeds: number;
  prohibitPower: boolean;
  prohibitSetTemperature: boolean;
  prohibitOperationMode: boolean;
  // Enhanced fields
  operatingState: OperatingState;
  isDefrosting: boolean;
  lastDefrostMinutesAgo: number | null;
  pendingFanRecovery: boolean;
  fanAutoRecovery: boolean;
  fanRecoveryDelayMinutes: number;
  pendingFanRecoveryAt: string | null;
  // Max temp reset fields
  maxTempResetEnabled: boolean;
  maxTempLimit: number;
  maxTempResetDelayMinutes: number;
  pendingTempResetAt: string | null;
  originalSetTemperature: number | null;
  tempResetCount24h: number;
  fanResetCount24h: number;
  // Checkout drop field
  nextCheckoutDropAt: string | null;
  // Efficiency fields - comparative
  degreeMinutes: number;
  efficiencyStatus: EfficiencyStatus;
  performanceRatio: number | null;
  efficiencyReason: string;
  baselineSampleCount: number;
  workloadFactor: number; // Higher target temp = more work needed
  // Energy fields
  hasEnergyMeter: boolean;
  currentEnergy: number | null;
  dailyEnergy: number | null;
  totalEnergy: number | null;
}

interface DevicesResponse {
  devices: HeatPumpDevice[];
  error?: string;
}

interface GlobalSettings {
  checkout_drop_enabled: boolean;
  checkout_drop_temperature: number;
  checkout_drop_time: string;
}

interface HeatPumpAdminProps {
  isViewer?: boolean;
}

const HeatPumpAdmin = ({ isViewer = false }: HeatPumpAdminProps) => {
  const queryClient = useQueryClient();
  const [openLocks, setOpenLocks] = useState<Record<number, boolean>>({});
  const [openResets, setOpenResets] = useState<Record<number, boolean>>({});
  const [optimisticState, setOptimisticState] = useState<Record<number, Partial<HeatPumpDevice>>>({});
  const [historyDevice, setHistoryDevice] = useState<{ id: number; name: string } | null>(null);
  const [localSliderValues, setLocalSliderValues] = useState<Record<string, number>>({});
  const [, forceUpdate] = useState(0);
  const [globalSettings, setGlobalSettings] = useState<GlobalSettings>({
    checkout_drop_enabled: false,
    checkout_drop_temperature: 20,
    checkout_drop_time: '10:00',
  });
  const [isSyncingDates, setIsSyncingDates] = useState(false);
  const [isSavingGlobalSettings, setIsSavingGlobalSettings] = useState(false);

  // Force re-render every second to update countdown timers
  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate(n => n + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch global settings
  useEffect(() => {
    const fetchGlobalSettings = async () => {
      const { data, error } = await supabase.functions.invoke('maintenance-settings', {
        body: { action: 'get_heat_pump_global_settings' },
      });
      if (!error && data?.settings) {
        setGlobalSettings(data.settings);
      }
    };
    fetchGlobalSettings();
  }, []);

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['melcloud-devices'],
    queryFn: async (): Promise<DevicesResponse> => {
      const { data, error } = await supabase.functions.invoke('melcloud-api', {
        method: 'GET',
        headers: { 'x-admin-password': getAdminToken() || '' },
      });
      
      if (error) {
        throw new Error(error.message);
      }
      
      return data;
    },
    staleTime: 60000,
    refetchInterval: 300000,
  });

  const prohibitMutation = useMutation({
    mutationFn: async (params: {
      deviceId: number;
      buildingId: number;
      prohibitPower?: boolean;
      prohibitSetTemperature?: boolean;
      prohibitOperationMode?: boolean;
    }) => {
      const { data, error } = await supabase.functions.invoke('melcloud-api', {
        method: 'POST',
        headers: { 'x-admin-password': getAdminToken() || '' },
        body: {
          action: 'setProhibitFlags',
          ...params,
        },
      });
      
      if (error) throw new Error(error.message);
      return data;
    },
    onSuccess: (_, variables) => {
      setOptimisticState(prev => {
        const next = { ...prev };
        delete next[variables.deviceId];
        return next;
      });
      queryClient.invalidateQueries({ queryKey: ['melcloud-devices'] });
    },
    onError: (error, variables) => {
      setOptimisticState(prev => {
        const next = { ...prev };
        delete next[variables.deviceId];
        return next;
      });
      toast.error(`Virhe: ${error.message}`);
    },
  });

  const settingsMutation = useMutation({
    mutationFn: async (params: {
      deviceId: number;
      deviceName: string;
      fanAutoRecovery?: boolean;
      fanRecoveryDelayMinutes?: number;
      maxTempResetEnabled?: boolean;
      maxTempLimit?: number;
      maxTempResetDelayMinutes?: number;
      vaneAutoRecovery?: boolean;
      vaneVerticalDefault?: number | null;
      vaneHorizontalDefault?: number | null;
      vaneRecoveryDelayMinutes?: number;
    }) => {
      const { data, error } = await supabase.functions.invoke('melcloud-api', {
        method: 'POST',
        headers: { 'x-admin-password': getAdminToken() || '' },
        body: {
          action: 'updateSettings',
          ...params,
        },
      });
      
      if (error) throw new Error(error.message);
      return data;
    },
    onSuccess: (_, variables) => {
      setOptimisticState(prev => {
        const next = { ...prev };
        delete next[variables.deviceId];
        return next;
      });
      toast.success('Asetukset tallennettu');
      queryClient.invalidateQueries({ queryKey: ['melcloud-devices'] });
    },
    onError: (error, variables) => {
      setOptimisticState(prev => {
        const next = { ...prev };
        delete next[variables.deviceId];
        return next;
      });
      toast.error(`Virhe: ${error.message}`);
    },
  });

  const handleProhibitToggle = (
    device: HeatPumpDevice,
    field: 'prohibitPower' | 'prohibitSetTemperature' | 'prohibitOperationMode',
    value: boolean
  ) => {
    setOptimisticState(prev => ({
      ...prev,
      [device.deviceId]: {
        ...prev[device.deviceId],
        [field]: value,
      },
    }));

    prohibitMutation.mutate({
      deviceId: device.deviceId,
      buildingId: device.buildingId,
      [field]: value,
    });
  };

  const handleSettingsChange = (
    device: HeatPumpDevice,
    field: 'fanAutoRecovery' | 'fanRecoveryDelayMinutes' | 'maxTempResetEnabled' | 'maxTempLimit' | 'maxTempResetDelayMinutes' | VaneSettingField,
    value: boolean | number | null
  ) => {
    setOptimisticState(prev => ({
      ...prev,
      [device.deviceId]: {
        ...prev[device.deviceId],
        [field]: value,
        // Clear pending when turning off auto-recovery
        ...(field === 'fanAutoRecovery' && value === false ? { pendingFanRecovery: false, pendingFanRecoveryAt: null } : {}),
        ...(field === 'maxTempResetEnabled' && value === false ? { pendingTempResetAt: null, originalSetTemperature: null } : {}),
        ...(field.startsWith('vane') ? { pendingVaneRecoveryAt: null } : {}),
      },
    }));

    const params: {
      deviceId: number;
      deviceName: string;
      fanAutoRecovery?: boolean;
      fanRecoveryDelayMinutes?: number;
      maxTempResetEnabled?: boolean;
      maxTempLimit?: number;
      maxTempResetDelayMinutes?: number;
      vaneAutoRecovery?: boolean;
      vaneVerticalDefault?: number | null;
      vaneHorizontalDefault?: number | null;
      vaneRecoveryDelayMinutes?: number;
    } = {
      deviceId: device.deviceId,
      deviceName: device.deviceName,
    };

    if (field === 'fanAutoRecovery') {
      params.fanAutoRecovery = value as boolean;
    } else if (field === 'fanRecoveryDelayMinutes') {
      params.fanRecoveryDelayMinutes = value as number;
    } else if (field === 'maxTempResetEnabled') {
      params.maxTempResetEnabled = value as boolean;
    } else if (field === 'maxTempLimit') {
      params.maxTempLimit = value as number;
    } else if (field === 'maxTempResetDelayMinutes') {
      params.maxTempResetDelayMinutes = value as number;
    } else if (field === 'vaneAutoRecovery') {
      params.vaneAutoRecovery = value as boolean;
    } else if (field === 'vaneVerticalDefault') {
      params.vaneVerticalDefault = value as number | null;
    } else if (field === 'vaneHorizontalDefault') {
      params.vaneHorizontalDefault = value as number | null;
    } else if (field === 'vaneRecoveryDelayMinutes') {
      params.vaneRecoveryDelayMinutes = value as number;
    }

    settingsMutation.mutate(params);
  };

  const getSliderValue = (key: string, apiValue: number) => {
    return localSliderValues[key] ?? apiValue;
  };

  const formatCountdown = (targetDate: string | null): string | null => {
    if (!targetDate) return null;
    const target = new Date(targetDate).getTime();
    const now = Date.now();
    const diff = target - now;
    
    if (diff <= 0) return 'Palautuu pian...';
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    if (minutes > 0) {
      return `${minutes} min ${seconds} s`;
    }
    return `${seconds} s`;
  };


  const getDeviceState = (device: HeatPumpDevice) => ({
    ...device,
    ...optimisticState[device.deviceId],
  });

  const getOperatingStateInfo = (state: OperatingState) => {
    switch (state) {
      case 'HEATING':
        return { 
          icon: <Flame className="w-4 h-4" />, 
          label: 'Lämmitys', 
          variant: 'default' as const,
          className: 'bg-orange-500 hover:bg-orange-600'
        };
      case 'COOLING':
        return { 
          icon: <Snowflake className="w-4 h-4" />, 
          label: 'Jäähdytys', 
          variant: 'default' as const,
          className: 'bg-blue-500 hover:bg-blue-600'
        };
      case 'DEFROST':
        return { 
          icon: <Snowflake className="w-4 h-4 animate-pulse" />, 
          label: 'Sulatus', 
          variant: 'default' as const,
          className: 'bg-cyan-500 hover:bg-cyan-600 animate-pulse'
        };
      case 'IDLE':
        return { 
          icon: <Power className="w-4 h-4" />, 
          label: 'Valmiustila', 
          variant: 'secondary' as const,
          className: ''
        };
      case 'OFF':
        return { 
          icon: <PowerOff className="w-4 h-4" />, 
          label: 'Pois päältä', 
          variant: 'outline' as const,
          className: ''
        };
      case 'ERROR':
        return { 
          icon: <AlertTriangle className="w-4 h-4" />, 
          label: 'Virhe / Offline', 
          variant: 'destructive' as const,
          className: ''
        };
      default:
        return { 
          icon: <Thermometer className="w-4 h-4" />, 
          label: 'Tuntematon', 
          variant: 'secondary' as const,
          className: ''
        };
    }
  };

  const getEfficiencyStatusInfo = (status: EfficiencyStatus, performanceRatio: number | null, reason: string, workloadFactor: number = 1, setTemperature: number = 21) => {
    const hasHighTarget = setTemperature > 21;
    const workloadPercent = Math.round((workloadFactor - 1) * 100);
    
    switch (status) {
      case 'SUFFICIENT':
        return {
          icon: <CheckCircle2 className="w-4 h-4" />,
          label: performanceRatio !== null && performanceRatio >= 100 
            ? hasHighTarget 
              ? `Teho riittää (${setTemperature}°C tavoite)`
              : `Pärjää hyvin (+${performanceRatio - 100}%)`
            : 'Teho riittää',
          description: reason,
          className: 'text-green-600 bg-green-100 dark:bg-green-900/30',
          trendIcon: performanceRatio !== null && performanceRatio > 100 
            ? <TrendingUp className="w-3 h-3" /> 
            : null,
          workloadInfo: hasHighTarget ? `Korkea tavoite +${workloadPercent}% työkuorma` : null,
        };
      case 'MARGINAL':
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          label: performanceRatio !== null 
            ? hasHighTarget
              ? `Kohtalainen (${setTemperature}°C tavoite)`
              : `Hieman heikompi (${performanceRatio}%)`
            : 'Teho rajamailla',
          description: reason,
          className: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30',
          trendIcon: <TrendingDown className="w-3 h-3" />,
          workloadInfo: hasHighTarget ? `Korkea tavoite lisää kuormaa +${workloadPercent}%` : null,
        };
      case 'INSUFFICIENT':
        return {
          icon: <AlertTriangle className="w-4 h-4" />,
          label: performanceRatio !== null 
            ? hasHighTarget
              ? `Tavoite ${setTemperature}°C liian korkea?`
              : `Teho ei riitä (${performanceRatio}%)`
            : 'Teho ei riitä',
          description: reason,
          className: 'text-red-600 bg-red-100 dark:bg-red-900/30',
          trendIcon: <TrendingDown className="w-3 h-3" />,
          workloadInfo: hasHighTarget ? `Korkea tavoite +${workloadPercent}% työkuorma` : null,
        };
      case 'LEARNING':
        return {
          icon: <GraduationCap className="w-4 h-4" />,
          label: 'Oppii...',
          description: reason,
          className: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30',
          trendIcon: null,
          workloadInfo: null,
        };
      default:
        return {
          icon: <Thermometer className="w-4 h-4" />,
          label: 'Analysoidaan...',
          description: reason || 'Ei dataa',
          className: 'text-muted-foreground bg-muted',
          trendIcon: null,
          workloadInfo: null,
        };
    }
  };

  const getOperationModeInfo = (mode: string) => {
    switch (mode) {
      case 'heating':
        return { icon: <Flame className="w-4 h-4 text-orange-500" />, name: 'Lämmitys' };
      case 'cooling':
        return { icon: <Snowflake className="w-4 h-4 text-blue-500" />, name: 'Jäähdytys' };
      case 'auto':
        return { icon: <Thermometer className="w-4 h-4 text-green-500" />, name: 'Auto' };
      case 'drying':
        return { icon: <Droplets className="w-4 h-4 text-yellow-500" />, name: 'Kuivaus' };
      case 'fan':
        return { icon: <Wind className="w-4 h-4 text-muted-foreground" />, name: 'Tuuletus' };
      default:
        return { icon: <Thermometer className="w-4 h-4 text-muted-foreground" />, name: mode };
    }
  };

  const formatLastCommunication = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Juuri nyt';
    if (diffMins < 60) return `${diffMins} min sitten`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} h sitten`;
    return date.toLocaleDateString('fi-FI');
  };

  const formatDefrostTime = (minutes: number | null): string => {
    if (minutes === null) return 'Ei sulatushistoriaa';
    if (minutes < 60) return `${minutes} min sitten`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)} h sitten`;
    return `${Math.floor(minutes / 1440)} pv sitten`;
  };

  const getFanSpeedLabel = (speed: number | undefined | null): string => {
    if (speed === undefined || speed === null) return '-';
    if (speed === 0) return 'AUTO';
    return String(speed);
  };

  const formatDegreeMinutes = (dm: number): string => {
    if (dm < 60) return `${Math.round(dm)} °C·min`;
    if (dm < 1440) return `${Math.round(dm / 60)} °C·h`;
    return `${(dm / 1440).toFixed(1)} °C·pv`;
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-3 text-muted-foreground">Ladataan lämpöpumppuja...</span>
        </CardContent>
      </Card>
    );
  }

  if (error || data?.error) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 gap-4">
          <AlertCircle className="w-12 h-12 text-destructive" />
          <p className="text-muted-foreground">
            {data?.error || (error instanceof Error ? error.message : 'Virhe ladattaessa lämpöpumppuja')}
          </p>
          <Button variant="outline" onClick={() => refetch()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Yritä uudelleen
          </Button>
        </CardContent>
      </Card>
    );
  }

  const devices = data?.devices || [];

  const handleSaveGlobalSettings = async () => {
    setIsSavingGlobalSettings(true);
    try {
      const { error } = await supabase.functions.invoke('maintenance-settings', {
        body: {
          action: 'update_heat_pump_global_settings',
          data: globalSettings,
        },
      });
      if (error) throw error;
      toast.success('Asetukset tallennettu');
    } catch (err) {
      toast.error('Virhe tallennettaessa asetuksia');
    } finally {
      setIsSavingGlobalSettings(false);
    }
  };

  const handleSyncDates = async () => {
    setIsSyncingDates(true);
    try {
      const { data, error } = await supabase.functions.invoke('maintenance-settings', {
        body: { action: 'sync_checkout_dates' },
      });
      if (error) throw error;

      const msg = data?.message
        ? data.message
        : `Lähtöpäivät synkronoitu: ${data?.synced ?? 0} pumppua päivitetty`;

      toast.success(msg);
      queryClient.invalidateQueries({ queryKey: ['melcloud-devices'] });
    } catch (err) {
      toast.error('Virhe synkronoitaessa lähtöpäiviä');
    } finally {
      setIsSyncingDates(false);
    }
  };

  const formatCheckoutDate = (dateStr: string | null): string | null => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const now = new Date();
    if (date <= now) return null;
    
    const weekdays = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'];
    const day = weekdays[date.getDay()];
    const dayNum = date.getDate();
    const month = date.getMonth() + 1;
    return `${day} ${dayNum}.${month}.`;
  };

  return (
    <div className="space-y-6">
      {/* Global Settings Card */}
      {!isViewer && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarCheck className="w-5 h-5" />
              Lähtöpäivän lämpötilapudotus
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
              <div className="flex items-center gap-3">
                <Switch
                  checked={globalSettings.checkout_drop_enabled}
                  onCheckedChange={(checked) => setGlobalSettings(prev => ({ ...prev, checkout_drop_enabled: checked }))}
                />
                <span className="text-sm">
                  {globalSettings.checkout_drop_enabled ? 'Käytössä' : 'Pois käytöstä'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Pudotuslämpötila:</span>
                <div className="flex items-center gap-2 w-48">
                  <Slider
                    value={[globalSettings.checkout_drop_temperature]}
                    onValueChange={([val]) => setGlobalSettings(prev => ({ ...prev, checkout_drop_temperature: val }))}
                    min={15}
                    max={22}
                    step={1}
                    disabled={!globalSettings.checkout_drop_enabled}
                  />
                  <span className="text-sm font-medium w-12">{globalSettings.checkout_drop_temperature}°C</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Kello:</span>
                <input
                  type="time"
                  value={globalSettings.checkout_drop_time}
                  onChange={(e) => setGlobalSettings(prev => ({ ...prev, checkout_drop_time: e.target.value }))}
                  disabled={!globalSettings.checkout_drop_enabled}
                  className="h-8 px-2 border rounded-md text-sm bg-background"
                />
              </div>

              <Button 
                size="sm" 
                onClick={handleSaveGlobalSettings}
                disabled={isSavingGlobalSettings}
              >
                {isSavingGlobalSettings ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Tallenna'}
              </Button>
            </div>

            {globalSettings.checkout_drop_enabled && (
              <div className="pt-2 border-t">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleSyncDates}
                  disabled={isSyncingDates}
                >
                  <RefreshCcw className={`w-4 h-4 mr-2 ${isSyncingDates ? 'animate-spin' : ''}`} />
                  Synkronoi lähtöpäivät Beds24:stä
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Synkronointi hakee seuraavan 14 päivän lähtöpäivät ja asettaa lämpötilapudotukset pumpuille, joilla on kiinteistömappaus.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="w-5 h-5" />
                Lämpöpumput
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {devices.length} laitetta
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
              Päivitä
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {devices.map((device) => {
          const modeInfo = getOperationModeInfo(device.operationMode);
          const stateInfo = getOperatingStateInfo(device.operatingState);
          const state = getDeviceState(device);
          const efficiencyInfo = getEfficiencyStatusInfo(
            state.efficiencyStatus || 'UNKNOWN',
            state.performanceRatio ?? null,
            state.efficiencyReason || '',
            state.workloadFactor ?? 1,
            device.setTemperature
          );
          const isUpdating = (prohibitMutation.isPending && 
            prohibitMutation.variables?.deviceId === device.deviceId) ||
            (settingsMutation.isPending && 
            settingsMutation.variables?.deviceId === device.deviceId);
          
          // Calculate temperature debt for display
          const tempDebt = Math.max(0, device.setTemperature - device.roomTemperature);
          
          return (
            <Card key={device.deviceId} className={device.isDefrosting ? 'ring-2 ring-cyan-500' : ''}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {modeInfo.icon}
                    <CardTitle className="text-base truncate">{device.deviceName}</CardTitle>
                  </div>
                  <Badge 
                    variant={stateInfo.variant}
                    className={`flex items-center gap-1 shrink-0 ${stateInfo.className}`}
                  >
                    {stateInfo.icon}
                    {stateInfo.label}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Temperatures - equal sizing for mobile readability */}
                <div className="grid grid-cols-3 gap-2 py-3">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-foreground">
                      {device.roomTemperature.toFixed(1)}°
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Huone</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-primary">
                      {device.setTemperature.toFixed(1)}°
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Tavoite</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-muted-foreground">
                      {device.actualOutdoorTemperature !== null 
                        ? `${device.actualOutdoorTemperature.toFixed(1)}°` 
                        : device.outdoorTemperature !== null 
                          ? `${device.outdoorTemperature.toFixed(1)}°` 
                          : '–'}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Ulko</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 text-xs sm:text-sm text-muted-foreground">
                  {tempDebt > 0 && (
                    <span className="text-orange-500">Velka: {tempDebt.toFixed(1)}°C</span>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span>{modeInfo.name}</span>
                  <span>•</span>
                  <span>Puhallin: {getFanSpeedLabel(device.fanSpeed)}</span>
                </div>

                {/* Efficiency status - now with comparative info */}
                {device.power && device.operatingState !== 'OFF' && (
                  <div className={`flex flex-col items-center gap-1 text-sm rounded-md py-2 px-3 ${efficiencyInfo.className}`}>
                    <div className="flex items-center gap-2">
                      {efficiencyInfo.icon}
                      <span className="font-medium">{efficiencyInfo.label}</span>
                      {efficiencyInfo.trendIcon}
                    </div>
                    <span className="text-xs opacity-75 text-center">
                      {efficiencyInfo.description}
                    </span>
                    {efficiencyInfo.workloadInfo && (
                      <span className="text-xs opacity-60 text-center flex items-center gap-1">
                        <ThermometerSun className="w-3 h-3" />
                        {efficiencyInfo.workloadInfo}
                      </span>
                    )}
                    {tempDebt > 0 && state.efficiencyStatus !== 'LEARNING' && (
                      <span className="text-xs opacity-60">
                        Tavoitteesta: -{tempDebt.toFixed(1)}°C
                      </span>
                    )}
                  </div>
                )}

                {/* Energy consumption - only shown if device has meter */}
                {device.hasEnergyMeter && (
                  <div className="flex items-center justify-center gap-3 text-sm bg-muted/50 rounded-md py-2 px-3">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <div className="flex flex-col items-center">
                      {device.dailyEnergy !== null && (
                        <span className="font-medium">
                          Tänään: {device.dailyEnergy.toFixed(1)} kWh
                        </span>
                      )}
                      {device.currentEnergy !== null && (
                        <span className="text-xs text-muted-foreground">
                          Nykyinen: {device.currentEnergy.toFixed(2)} kW
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Defrost status */}
                <div className="text-center text-sm">
                  {device.isDefrosting ? (
                    <span className="text-cyan-600 font-medium flex items-center justify-center gap-1">
                      <Snowflake className="w-4 h-4 animate-pulse" />
                      Sulatus käynnissä
                    </span>
                  ) : device.lastDefrostMinutesAgo !== null ? (
                    <span className="text-muted-foreground">
                      Viimeisin sulatus: {formatDefrostTime(device.lastDefrostMinutesAgo)}
                    </span>
                  ) : null}
                </div>

                {/* Checkout drop date - shown if scheduled */}
                {formatCheckoutDate(state.nextCheckoutDropAt) && (
                  <div className="text-center text-sm border border-border rounded-md py-2 px-3 flex items-center justify-center gap-2 bg-accent/40 text-foreground">
                    <CalendarCheck className="w-4 h-4" />
                    Lähtöpäivän pudotus: {formatCheckoutDate(state.nextCheckoutDropAt)}
                  </div>
                )}

                {/* Pending recovery countdown - shown outside menu for visibility */}
                {state.pendingFanRecoveryAt && state.fanAutoRecovery && (
                  <div className="text-center text-sm text-amber-600 bg-amber-50 dark:bg-amber-900/20 rounded-md py-2 px-3 flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    {device.isDefrosting 
                      ? 'Puhalluspalautus odottaa sulatuksen päättymistä'
                      : `Puhallusteho palautuu: ${formatCountdown(state.pendingFanRecoveryAt)}`
                    }
                  </div>
                )}
                {state.pendingTempResetAt && state.maxTempResetEnabled && (
                  <div className="text-center text-sm text-amber-600 bg-amber-50 dark:bg-amber-900/20 rounded-md py-2 px-3 flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    Lämpötila palautuu {state.maxTempLimit}°C:een: {formatCountdown(state.pendingTempResetAt)}
                  </div>
                )}

                {/* History button */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-muted-foreground"
                  onClick={() => setHistoryDevice({ id: device.deviceId, name: device.deviceName })}
                >
                  <History className="w-4 h-4 mr-2" />
                  Näytä lämpö- ja tehoanalyysi
                </Button>

                {/* Value resets - combined menu */}
                <Collapsible 
                  open={openResets[device.deviceId]} 
                  onOpenChange={(open) => setOpenResets(prev => ({ ...prev, [device.deviceId]: open }))}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-full justify-between text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Settings className="w-4 h-4" />
                        Arvojen palautukset
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${openResets[device.deviceId] ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 space-y-6">
                    <VaneRecoverySettings device={state} disabled={isUpdating || isViewer} countdown={formatCountdown}
                      onChange={(field, value) => handleSettingsChange(device, field, value)} />
                    {/* Fan speed recovery */}
                    <div className="space-y-3 p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <Wind className="w-4 h-4" />
                          Puhallustehon palautus
                        </div>
                        {state.fanResetCount24h > 0 && (
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <RotateCcw className="w-3 h-3" />
                            {state.fanResetCount24h}× / 24h
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm">Automaattinen palautus</label>
                        <Switch
                          checked={state.fanAutoRecovery}
                          onCheckedChange={(checked) => handleSettingsChange(device, 'fanAutoRecovery', checked)}
                          disabled={isUpdating || isViewer}
                        />
                      </div>
                      {state.fanAutoRecovery && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <label>Palautusviive</label>
                            <span className="font-medium">{getSliderValue(`fan_${device.deviceId}`, state.fanRecoveryDelayMinutes)} min</span>
                          </div>
                          <Slider
                            value={[getSliderValue(`fan_${device.deviceId}`, state.fanRecoveryDelayMinutes)]}
                            onValueChange={([value]) => setLocalSliderValues(prev => ({
                              ...prev,
                              [`fan_${device.deviceId}`]: value
                            }))}
                            onValueCommit={([value]) => {
                              handleSettingsChange(device, 'fanRecoveryDelayMinutes', value);
                              setLocalSliderValues(prev => {
                                const next = { ...prev };
                                delete next[`fan_${device.deviceId}`];
                                return next;
                              });
                            }}
                            min={15}
                            max={180}
                            step={15}
                            disabled={isUpdating || isViewer}
                          />
                          <p className="text-xs text-muted-foreground">
                            Jos puhallusteho on AUTO, 1, 2 tai 3, se palautetaan tasolle 4 määritetyn ajan jälkeen.
                          </p>
                          {/* Countdown timer for fan recovery */}
                          {state.pendingFanRecoveryAt && !device.isDefrosting && (
                            <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 dark:bg-amber-900/20 rounded-md px-3 py-2">
                              <Clock className="w-4 h-4" />
                              <span>Palautuu: {formatCountdown(state.pendingFanRecoveryAt)}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Max temperature reset */}
                    <div className="space-y-3 p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <ThermometerSun className="w-4 h-4" />
                          Maksimilämpötilan palautus
                        </div>
                        {state.tempResetCount24h > 0 && (
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <RotateCcw className="w-3 h-3" />
                            {state.tempResetCount24h}× / 24h
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <label className="text-sm">Automaattinen palautus</label>
                        <Switch
                          checked={state.maxTempResetEnabled}
                          onCheckedChange={(checked) => handleSettingsChange(device, 'maxTempResetEnabled', checked)}
                          disabled={isUpdating || isViewer}
                        />
                      </div>
                      {state.maxTempResetEnabled && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <label>Maksimilämpötila</label>
                            <span className="font-medium">{getSliderValue(`maxTemp_${device.deviceId}`, state.maxTempLimit)}°C</span>
                          </div>
                          <Slider
                            value={[getSliderValue(`maxTemp_${device.deviceId}`, state.maxTempLimit)]}
                            onValueChange={([value]) => setLocalSliderValues(prev => ({
                              ...prev,
                              [`maxTemp_${device.deviceId}`]: value
                            }))}
                            onValueCommit={([value]) => {
                              handleSettingsChange(device, 'maxTempLimit', value);
                              setLocalSliderValues(prev => {
                                const next = { ...prev };
                                delete next[`maxTemp_${device.deviceId}`];
                                return next;
                              });
                            }}
                            min={18}
                            max={28}
                            step={1}
                            disabled={isUpdating || isViewer}
                          />
                          <div className="flex items-center justify-between text-sm">
                            <label>Palautusviive</label>
                            <span className="font-medium">{getSliderValue(`maxTempDelay_${device.deviceId}`, state.maxTempResetDelayMinutes)} min</span>
                          </div>
                          <Slider
                            value={[getSliderValue(`maxTempDelay_${device.deviceId}`, state.maxTempResetDelayMinutes)]}
                            onValueChange={([value]) => setLocalSliderValues(prev => ({
                              ...prev,
                              [`maxTempDelay_${device.deviceId}`]: value
                            }))}
                            onValueCommit={([value]) => {
                              handleSettingsChange(device, 'maxTempResetDelayMinutes', value);
                              setLocalSliderValues(prev => {
                                const next = { ...prev };
                                delete next[`maxTempDelay_${device.deviceId}`];
                                return next;
                              });
                            }}
                            min={15}
                            max={180}
                            step={15}
                            disabled={isUpdating || isViewer}
                          />
                          <p className="text-xs text-muted-foreground">
                            Jos tavoitelämpötila nostetaan yli {state.maxTempLimit}°C, se palautetaan takaisin määritetyn ajan jälkeen.
                          </p>
                          {/* Countdown timer for temp reset */}
                          {state.pendingTempResetAt && (
                            <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 dark:bg-amber-900/20 rounded-md px-3 py-2">
                              <Clock className="w-4 h-4" />
                              <span>Palautetaan {state.maxTempLimit}°C:een: {formatCountdown(state.pendingTempResetAt)}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Prohibit locks */}
                <Collapsible 
                  open={openLocks[device.deviceId]} 
                  onOpenChange={(open) => setOpenLocks(prev => ({ ...prev, [device.deviceId]: open }))}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-full justify-between text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Kaukosäätimen lukitukset
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${openLocks[device.deviceId] ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Estä virran säätö</label>
                      <Switch
                        checked={state.prohibitPower}
                        onCheckedChange={(checked) => handleProhibitToggle(device, 'prohibitPower', checked)}
                        disabled={isUpdating}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Estä lämpötilan säätö</label>
                      <Switch
                        checked={state.prohibitSetTemperature}
                        onCheckedChange={(checked) => handleProhibitToggle(device, 'prohibitSetTemperature', checked)}
                        disabled={isUpdating}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm">Estä tilan vaihto</label>
                      <Switch
                        checked={state.prohibitOperationMode}
                        onCheckedChange={(checked) => handleProhibitToggle(device, 'prohibitOperationMode', checked)}
                        disabled={isUpdating}
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* History modal */}
      {historyDevice && (
        <HeatPumpHistory
          deviceId={historyDevice.id}
          deviceName={historyDevice.name}
          open={!!historyDevice}
          onOpenChange={(open) => !open && setHistoryDevice(null)}
        />
      )}
    </div>
  );
};

export default HeatPumpAdmin;
