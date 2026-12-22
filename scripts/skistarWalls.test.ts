import { test, expect } from 'bun:test';
import { prepareSkistarViewer } from './prepare-skistar-viewer.mjs';

// The fixture is reconstructed from the exact adaptation markers, not model data.
const fixture = '<button id="height">Seinät</button></style>' +
 'H=ft?.96:1.13,ut=(xt,_t=!1)=>ft?.96:Rt?' +
 '_t=(R,Tt=!1)=>xt?.965:y?w.in.constant=xt?.965:1.142' +
 'i("#height").hidden=m!==0i("#height").textContent=p?"Madalla ulkosein\\xE4t":"Automaattinen"' +
 'i("#height").hidden=E!==0i("#height").textContent=y?"Madalla ulkosein\\xE4t":"Automaattinen"';

test('both viewer branches use full-height overview walls and retain low floor plans', () => {
 const result = prepareSkistarViewer(fixture);
 const first = result.match(/H=([^,]+),ut=/)![1];
 const second = result.match(/w.in.constant=([^i]+)i\(/)![1];
 expect(new Function('ft', 'p', `return ${first}`)(false, true)).toBe(3.2);
 expect(new Function('ft', 'p', `return ${first}`)(true, true)).toBe(.96);
 expect(new Function('ft', 'p', `return ${first}`)(false, false)).toBe(1.13);
 expect(new Function('xt', 'y', `return ${second}`)(false, true)).toBe(3.2);
 expect(new Function('xt', 'y', `return ${second}`)(true, true)).toBe(.965);
 expect(new Function('xt', 'y', `return ${second}`)(false, false)).toBe(1.142);
});
test('lowering is an optional setting with an explicit reversible action', () => {
 const result = prepareSkistarViewer(fixture);
 expect(result).toContain('<details id="wall-settings"><summary>Lisäasetukset</summary>');
 expect(result).toContain('"Madalla seinät":"Korota seinät"');
 expect(result).toContain('i("#wall-settings").hidden=m!==0');
 expect(result).toContain('i("#wall-settings").hidden=E!==0');
});
