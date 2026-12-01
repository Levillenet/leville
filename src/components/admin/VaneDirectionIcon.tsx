import { Ban, CircleHelp } from 'lucide-react';
import { vaneDisplay, type VaneAxis } from '@/lib/vaneDirection';

const verticalEnds = [[83, 18], [80, 31], [72, 46], [57, 61], [35, 69]];
const horizontalEnds = [[12, 62], [28, 68], [48, 71], [68, 68], [84, 62]];

/** Relative vane positions, not measured airflow angles. Decorative next to a text label. */
export default function VaneDirectionIcon({ axis, value, supported, compact = false, unknown = false }: {
  axis: VaneAxis;
  value: number | null;
  supported: number[];
  compact?: boolean;
  unknown?: boolean;
}) {
  const display = unknown ? { kind: 'unknown' as const } : vaneDisplay(axis, value, supported);
  const size = compact ? 'h-8 w-10' : 'h-16 w-20';
  if (display.kind === 'none' || display.kind === 'unknown') {
    const Icon = display.kind === 'none' ? Ban : CircleHelp;
    return <span aria-hidden="true" className={`${size} flex shrink-0 items-center justify-center text-muted-foreground`}><Icon className={compact ? 'h-4 w-4' : 'h-6 w-6'} /></span>;
  }
  const origin = axis === 'vertical' ? [25, 18] : [48, 18];
  const ends = axis === 'vertical' ? verticalEnds : horizontalEnds;
  return <svg aria-hidden="true" viewBox="0 0 96 80" className={`${size} shrink-0 overflow-visible`} fill="none">
    {axis === 'vertical'
      ? <rect x="4" y="6" width="21" height="12" rx="2" className="fill-muted stroke-muted-foreground" strokeWidth="1.5" />
      : <rect x="24" y="5" width="48" height="12" rx="2" className="fill-muted stroke-muted-foreground" strokeWidth="1.5" />}
    {ends.map(([x, y], index) => {
      const selected = display.kind === 'position' ? display.position === index + 1
        : display.kind === 'split' ? index === 0 || index === 4 : false;
      const dx = x - origin[0], dy = y - origin[1];
      const length = Math.hypot(dx, dy);
      const ux = dx / length, uy = dy / length;
      const arrow = `${x - 7 * ux + 3.5 * uy},${y - 7 * uy - 3.5 * ux} ${x},${y} ${x - 7 * ux - 3.5 * uy},${y - 7 * uy + 3.5 * ux}`;
      return <g key={index} className={selected ? 'text-primary' : 'text-muted-foreground/25'} stroke="currentColor" strokeWidth={selected ? 3 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M ${origin[0]} ${origin[1]} L ${x} ${y}`} />
        <polyline points={arrow} />
      </g>;
    })}
    {display.kind === 'auto' && <text x="48" y="53" textAnchor="middle" className="fill-primary font-bold" fontSize="22">A</text>}
    {display.kind === 'swing' && <g className="text-primary" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {axis === 'vertical' ? <><path d="M 80 21 Q 83 55 39 68" /><path d="m 76 27 4 -6 5 5 M 46 69 l -7 -1 3 -7" /></>
        : <><path d="M 15 54 Q 48 83 81 54" /><path d="m 15 61 0 -7 7 1 M 74 55 l 7 -1 0 7" /></>}
    </g>}
  </svg>;
}