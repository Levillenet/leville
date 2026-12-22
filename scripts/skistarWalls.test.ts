import { test, expect } from 'bun:test';
import { prepareSkistarViewer } from './prepare-skistar-viewer.mjs';

// The fixture is reconstructed from the exact adaptation markers, not model data.
const fixture = '<div id="wallControl" role="group" aria-label="Seinien korkeus"><button data-wall="full">Täyskorkeat</button></div></style>' +
 'rn="auto";try{' +
 'g<2&&rn!=="full"&&w();y.visible=g<2&&rn!=="full",g>1||rn==="full");Sl.hidden=g>1;' +
 'A<2&&rn!=="full"&&dt();O.visible=A<2&&rn!=="full",A>1||rn==="full");Sl.hidden=A>1;';

test('walls are full height by default and the floor plan stays low', () => {
 const result = prepareSkistarViewer(fixture);
 expect(result).toContain('rn="full";try{');
 for (const view of ['g', 'A']) {
  const lowers = result.match(new RegExp(`${view}<2&&(\\(rn!=="full"\\|\\|${view}===1\\))&&`))![1];
  const run = (rn: string, v: number) => new Function('rn', view, `return ${view}<2&&${lowers}`)(rn, v);
  expect(run('full', 0)).toBe(false); // overview: full height
  expect(run('full', 1)).toBe(true); // floor plan: lowered
  expect(run('low', 0)).toBe(true);
  expect(run('auto', 0)).toBe(true);
  expect(run('full', 2)).toBe(false); // room views untouched
 }
});
test('lowering sits behind a collapsed advanced setting', () => {
 const result = prepareSkistarViewer(fixture);
 expect(result).toContain('<details id="wallSettings"><summary>Lisäasetukset</summary><div id="wallControl"');
 expect(result).not.toContain('<details id="wallSettings" open');
 expect(result).toContain('Sl.parentElement.hidden=g>1');
 expect(result).toContain('Sl.parentElement.hidden=A>1');
});
