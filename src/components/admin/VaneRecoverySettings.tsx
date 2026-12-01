import { useState } from "react";
import { Wind } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
    { name: 'Pystysuunta', options: vertical, current: device.vaneVertical, value: device.vaneVerticalDefault, field: 'vaneVerticalDefault' as const, labels: verticalLabels },
    { name: 'Vaakasuunta', options: horizontal, current: device.vaneHorizontal, value: device.vaneHorizontalDefault, field: 'vaneHorizontalDefault' as const, labels: horizontalLabels },
  ];
  return <div className="space-y-3 p-3 bg-muted/30 rounded-lg">
    <div className="flex items-center gap-2 text-sm font-medium"><Wind className="w-4 h-4" />Puhallussuunnan palautus</div>
    {axes.map(axis => <div key={axis.field} className="space-y-1">
      <label htmlFor={`${axis.field}_${device.deviceId}`} className="text-sm">{axis.name}</label>
      {axis.options.length > 0 ? <>
        <p className="text-xs text-muted-foreground">Nykyinen: {axis.current === null ? 'Ei tietoa' : axis.labels[axis.current] ?? 'Ei tietoa'}</p>
        <Select value={axis.value == null ? 'none' : String(axis.value)} onValueChange={value => onChange(axis.field, value === 'none' ? null : Number(value))} disabled={disabled}>
          <SelectTrigger id={`${axis.field}_${device.deviceId}`} aria-label={`${axis.name} oletus`}><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Ei palautusta</SelectItem>
            {axis.options.map(value => <SelectItem key={value} value={String(value)}>{axis.labels[value] ?? String(value)}</SelectItem>)}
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