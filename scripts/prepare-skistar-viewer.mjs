/** Only adapt the supplied viewer's wall controls; keep model data untouched. */
export function prepareSkistarViewer(source) {
  const replace = (from, to, count = 1) => {
    if (source.split(from).length - 1 !== count) throw new Error(`Unexpected viewer source: ${from}`);
    source = source.replaceAll(from, to);
  };
  replace('<button id="height">Seinät</button>', '<details id="wall-settings"><summary>Lisäasetukset</summary><button id="height" aria-pressed="false">Madalla seinät</button></details>');
  replace('</style>', '#wall-settings{position:relative}#wall-settings summary{cursor:pointer;padding:10px;font-weight:600}#wall-settings[open] #height{position:absolute;right:0;top:100%;background:#fffef9;min-width:140px}\n</style>');
  // High overview walls, low floor plan; original manual lowering remains available.
  replace('H=ft?.96:1.13,ut=(xt,_t=!1)=>ft?.96:Rt?', 'H=ft?.96:p?3.2:1.13,ut=(xt,_t=!1)=>ft?.96:Rt?3.2:Rt?');
  replace('_t=(R,Tt=!1)=>xt?.965:y?', '_t=(R,Tt=!1)=>xt?.965:y?3.2:y?');
  replace('w.in.constant=xt?.965:1.142', 'w.in.constant=xt?.965:y?3.2:1.142');
  for (const [state, view] of [['p', 'm'], ['y', 'E']]) {
    replace(`i("#height").hidden=${view}!==0`, `i("#wall-settings").hidden=${view}!==0`);
    replace(`i("#height").textContent=${state}?"Madalla ulkosein\\xE4t":"Automaattinen"`, `i("#height").setAttribute("aria-pressed",!${state}),i("#height").textContent=${state}?"Madalla seinät":"Korota seinät"`);
  }
  return source;
}
