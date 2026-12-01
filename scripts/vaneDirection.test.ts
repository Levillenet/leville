import { test, expect } from 'bun:test';
import { vaneDisplay } from '../src/lib/vaneDirection';

test('MELCloud positions 1–5 retain their order on both axes', () => {
  for (const axis of ['vertical', 'horizontal'] as const) {
    for (const position of [1, 2, 3, 4, 5]) {
      expect(vaneDisplay(axis, position, [0, 1, 2, 3, 4, 5])).toEqual({ kind: 'position', position });
    }
  }
});
test('swing and split use only their axis-specific MELCloud values', () => {
  expect(vaneDisplay('vertical', 7, [7])).toEqual({ kind: 'swing' });
  expect(vaneDisplay('horizontal', 12, [12])).toEqual({ kind: 'swing' });
  expect(vaneDisplay('horizontal', 8, [8])).toEqual({ kind: 'split' });
  expect(vaneDisplay('vertical', 12, [12])).toEqual({ kind: 'unknown' });
  expect(vaneDisplay('horizontal', 7, [7])).toEqual({ kind: 'unknown' });
  expect(vaneDisplay('vertical', 8, [8])).toEqual({ kind: 'unknown' });
});
test('automatic, unmanaged and unsupported values are distinct', () => {
  expect(vaneDisplay('vertical', 0, [0, 1])).toEqual({ kind: 'auto' });
  expect(vaneDisplay('horizontal', null, [0, 1])).toEqual({ kind: 'none' });
  expect(vaneDisplay('vertical', 3, [1])).toEqual({ kind: 'unknown' });
  expect(vaneDisplay('vertical', 99, [99])).toEqual({ kind: 'unknown' });
});