import { useState } from "react";
import { Wind } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import VaneDirectionIcon from './VaneDirectionIcon';

export interface VaneSettingsDevice {
  deviceId: number;
  vaneVertical: number | null;
  vaneHorizontal: number | null;
  vaneVerticalOptions: number[];
  vaneHorizontalOptions: number[];
  vaneAutoRecovery: boolean;
  vaneVerticalDefault: number | null;
  vaneHorizontalDefault: number | null;
  vaneRecoveryDelayMinutes: number;
  pendingVaneRecoveryAt: string | null;
  lastVaneResetAt: string | null;
  vaneRecoveryError: string | null;
}

export type VaneSettingField = 'vaneAutoRecovery' | 'vaneVerticalDefault' | 'vaneHorizontalDefault' | 'vaneRecoveryDelayMinutes';

const verticalLabels: Record<number, string> = { 0: 'Automaattinen', 1: '1 · Ylös', 2: '2', 3: '3', 4: '4', 5: '5 · Alas', 7: 'Heilunta' };
const horizontalLabels: Record<number, string> = { 0: 'Automaattinen', 1: '1 · Vasen', 2: '2', 3: '3 · Keskellä', 4: '4', 5: '5 · Oikea', 8: 'Jaettu', 12: 'Heilunta' };

export default function VaneRecoverySettings({ device, disabled, onChange, countdown }: {
  device: VaneSettingsDevice;
  disabled: boolean;
  onChange: (field: VaneSettingField, value: boolean | number | null) => void;
  countdown: (at: string | null) => string | null;
}) {
  const [delay, setDelay] = useState<number | null>(null);
  const vertical = device.vaneVerticalOptions ?? [];
  const horizontal = device.vaneHorizontalOptions ?? [];
  const configured = (device.vaneVerticalDefault !== null && vertical.includes(device.vaneVerticalDefault))
    || (device.vaneHorizontalDefault !== null && horizontal.includes(device.vaneHorizontalDefault));
  const axes = [
    { name: 'Pystysuunta', axis: 'vertical' as const, options: vertical, current: device.vaneVertical, value: device.vaneVerticalDefault, field: 'vaneVerticalDefault' as const, labels: verticalLabels },
    { name: 'Vaakasuunta', axis: 'horizontal' as const, options: horizontal, current: device.vaneHorizontal, value: device.vaneHorizontalDefault, field: 'vaneHorizontalDefault' as const, labels: horizontalLabels },
  ];
  return <div className="space-y-3 p-3 bg-muted/30 rounded-lg">
    <div className="flex items-center gap-2 text-sm font-medium"><Wind className="w-4 h-4" />Puhallussuunnan palautus</div>
    {axes.map(axis => <div key={axis.field} className="space-y-1">
      <div className="text-sm font-medium">{axis.name} <span className="font-normal text-xs text-muted-foreground">· {axis.axis === 'vertical' ? 'Sivulta' : 'Ylhäältä'}</span></div>
      {axis.options.length > 0 ? <>
        <div className="grid grid-cols-2 gap-2 py-1">
          <div className="flex min-w-0 flex-col items-center text-center">
            <p className="text-xs text-muted-foreground">Nykyinen suunta</p>
            <VaneDirectionIcon axis={axis.axis} value={axis.current} supported={axis.options} unknown={axis.current === null} />
            <p className="text-xs">{axis.current === null || !axis.options.includes(axis.current) ? 'Ei tietoa' : axis.labels[axis.current] ?? 'Ei tietoa'}</p>
          </div>
          <div className="flex min-w-0 flex-col items-center text-center">
            <label htmlFor={`${axis.field}_${device.deviceId}`} className="text-xs text-muted-foreground">Palautuksen oletus</label>
            <VaneDirectionIcon axis={axis.axis} value={axis.value} supported={axis.options} />
            <p className="text-xs">{axis.value === null ? 'Ei palautusta' : axis.options.includes(axis.value) ? axis.labels[axis.value] ?? 'Ei tietoa' : 'Ei tietoa'}</p>
          </div>
        </div>
        <Select value={axis.value == null ? 'none' : String(axis.value)} onValueChange={value => onChange(axis.field, value === 'none' ? null : Number(value))} disabled={disabled}>
          <SelectTrigger id={`${axis.field}_${device.deviceId}`} aria-label={`${axis.name} oletus`} className="h-11"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="none"><span className="flex items-center gap-2"><VaneDirectionIcon axis={axis.axis} value={null} supported={axis.options} compact />Ei palautusta</span></SelectItem>
            {axis.options.map(value => <SelectItem key={value} value={String(value)}><span className="flex items-center gap-2"><VaneDirectionIcon axis={axis.axis} value={value} supported={axis.options} compact />{axis.labels[value] ?? String(value)}</span></SelectItem>)}
          </SelectContent>
        </Select>
      </> : <p className="text-xs text-muted-foreground">Ohjaus ei käytettävissä</p>}
    </div>)}
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={`vane_enabled_${device.deviceId}`} className="text-sm">Automaattinen palautus</label>
      <Switch id={`vane_enabled_${device.deviceId}`} aria-label="Puhallussuunnan automaattinen palautus" checked={device.vaneAutoRecovery ?? false} onCheckedChange={value => onChange('vaneAutoRecovery', value)} disabled={disabled || !configured} />
    </div>
    <div className="flex justify-between gap-2 text-sm"><label>Palautusviive</label><span className="font-medium">{delay ?? device.vaneRecoveryDelayMinutes ?? 60} min</span></div>
    <Slider aria-label="Puhallussuunnan palautusviive" value={[delay ?? device.vaneRecoveryDelayMinutes ?? 60]} min={15} max={180} step={15} disabled={disabled || !configured}
      onValueChange={([value]) => setDelay(value)} onValueCommit={([value]) => { onChange('vaneRecoveryDelayMinutes', value); setDelay(null); }} />
    {device.pendingVaneRecoveryAt && <p className="text-xs text-muted-foreground">Puhallussuunta palautuu: {countdown(device.pendingVaneRecoveryAt)}</p>}
    {device.lastVaneResetAt && <p className="text-xs text-muted-foreground">Viimeisin palautus: {new Date(device.lastVaneResetAt).toLocaleString('fi-FI', { timeZone: 'Europe/Helsinki' })}</p>}
    {device.vaneRecoveryError && <p className="text-xs text-destructive">{device.vaneRecoveryError}</p>}
  </div>;
}