import { test, expect } from 'bun:test';
import { snowYearSeries } from '../src/lib/snowYearSeries';

test('the observed current calendar year is highlighted and drawn last, retaining palette indices', () => {
  expect(snowYearSeries([2026, 2025, 2024], [{ date: '01.12', '2026': 30, '2025': 40 }], new Date(2026, 11, 13))).toEqual([
    { year: 2025, colorIndex: 1, isCurrent: false },
    { year: 2024, colorIndex: 2, isCurrent: false },
    { year: 2026, colorIndex: 0, isCurrent: true },
  ]);
});

test('highlight follows the calendar year at New Year regardless of input order', () => {
  const data = [{ date: '01.01', '2026': 0, '2027': 20 }];
  expect(snowYearSeries([2025, 2027, 2026], data, new Date(2026, 11, 31)).filter((s) => s.isCurrent).map((s) => s.year)).toEqual([2026]);
  expect(snowYearSeries([2025, 2027, 2026], data, new Date(2027, 0, 1)).filter((s) => s.isCurrent).map((s) => s.year)).toEqual([2027]);
});

test('no older year is highlighted when the current year is absent or has no numeric observations', () => {
  const now = new Date(2026, 11, 13);
  expect(snowYearSeries([2025, 2024], [{ date: '01.12', '2025': 30 }], now).some((s) => s.isCurrent)).toBe(false);
  expect(snowYearSeries([2026, 2025], [{ date: '01.12', '2026': null, '2025': 30 }], now).some((s) => s.isCurrent)).toBe(false);
  expect(snowYearSeries([2026], [], now).some((s) => s.isCurrent)).toBe(false);
});