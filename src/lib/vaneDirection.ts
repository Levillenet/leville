export type VaneAxis = 'vertical' | 'horizontal';
export type VaneDisplay =
  | { kind: 'position'; position: number }
  | { kind: 'auto' | 'swing' | 'split' | 'none' | 'unknown' };

// Presentation only: preserve MELCloud's axis-specific values, never infer an angle.
export function vaneDisplay(axis: VaneAxis, value: number | null, supported: number[]): VaneDisplay {
  if (value === null) return { kind: 'none' };
  if (!supported.includes(value)) return { kind: 'unknown' };
  if (value === 0) return { kind: 'auto' };
  if (Number.isInteger(value) && value >= 1 && value <= 5) return { kind: 'position', position: value };
  if ((axis === 'vertical' && value === 7) || (axis === 'horizontal' && value === 12)) return { kind: 'swing' };
  if (axis === 'horizontal' && value === 8) return { kind: 'split' };
  return { kind: 'unknown' };
}