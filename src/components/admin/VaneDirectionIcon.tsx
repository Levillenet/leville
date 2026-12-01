import { Ban, CircleHelp, RefreshCw } from 'lucide-react';
import { vaneDisplay, type VaneAxis } from '@/lib/vaneDirection';

// Bar endpoints traced from the MELCloud app's vane pickers (position 1 → 5).
const verticalBars = [[43, 6, 80, 16], [39, 19, 71, 38], [31, 30, 57, 57], [20, 40, 38, 72], [7, 46, 17, 81]];
const horizontalBars = [[24, 27, 7, 57], [36, 32, 27, 64], [48, 33, 48, 67], [61, 31, 70, 64], [72, 25, 89, 55]];

/** Relative vane positions drawn like MELCloud, not measured airflow angles. Decorative next to a text label. */
export default function VaneDirectionIcon({ axis, value, supported, compact = false, unknown = false }: {
  axis: VaneAxis;
  value: number | null;
  supported: number[];
  compact?: boolean;
  unknown?: boolean;
}) {
  const display = unknown ? { kind: 'unknown' as const } : vaneDisplay(axis, value, supported);
  const size = compact ? 'h-9 w-10' : 'h-[4.7rem] w-20';
  if (display.kind === 'none' || display.kind === 'unknown') {
    const Icon = display.kind === 'none' ? Ban : CircleHelp;
    return <span aria-hidden="true" className={`${size} flex shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground`}><Icon className={compact ? 'h-4 w-4' : 'h-6 w-6'} /></span>;
  }
  const bars = axis === 'vertical' ? verticalBars : horizontalBars;
  return <svg aria-hidden="true" viewBox="0 0 96 90" className={`${size} shrink-0`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect width="96" height="90" rx="8" className="fill-muted" />
    {bars.map(([x1, y1, x2, y2], index) => {
      const selected = display.kind === 'position' ? display.position === index + 1
        : display.kind === 'split' ? index === 0 || index === 4 : false;
      return <line key={index} data-selected={selected} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="6.5" stroke="currentColor"
        className={selected ? 'text-primary' : 'text-muted-foreground/30'} />;
    })}
    {display.kind === 'auto' && <>
      <circle cx="48" cy="46" r="19" className="fill-background" />
      <RefreshCw x={35} y={33} width={26} height={26} className="text-primary" />
    </>}
    {display.kind === 'swing' && <g className="text-primary" stroke="currentColor" strokeWidth="3.5">
      {axis === 'vertical'
        ? <><path d="M 33 5 Q 30 27 6 36" /><path d="M 28 11 L 33 5 L 36 12 M 11 30 L 6 36 L 14 37" /></>
        : <><path d="M 12 72 Q 48 92 84 72" /><path d="M 20 72 L 12 72 L 16 79 M 76 72 L 84 72 L 80 79" /></>}
    </g>}
  </svg>;
}
