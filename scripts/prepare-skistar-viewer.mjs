/** Only adapt the supplied viewer's wall controls; keep model data untouched. */
export function prepareSkistarViewer(source) {
  const replace = (from, to, count = 1) => {
    if (source.split(from).length - 1 !== count) throw new Error(`Unexpected viewer source: ${from}`);
    source = source.replaceAll(from, to);
  };
  // Lowering options live behind a collapsed advanced setting.
  replace('<div id="wallControl" role="group" aria-label="Seinien korkeus">', '<details id="wallSettings"><summary>Lisäasetukset</summary><div id="wallControl" role="group" aria-label="Seinien korkeus">');
  replace('<button data-wall="full">Täyskorkeat</button></div>', '<button data-wall="full">Täyskorkeat</button></div></details>');
  replace('</style>', '#wallSettings{position:fixed;right:18px;top:76px;z-index:2}#wallSettings summary{cursor:pointer;min-height:40px;display:flex;align-items:center;justify-content:flex-end;padding:0 13px;border-radius:15px;background:#fffefaf5;font:600 14px Arial,sans-serif;width:max-content;margin-left:auto}#wallSettings summary:focus-visible{outline:2px solid #244c43}#wallSettings #wallControl{position:absolute;right:0;top:calc(100% + 4px)}@media(max-width:700px){#wallSettings{top:100px;right:9px}#wallSettings summary{min-height:36px;font-size:13px;padding:0 9px}}@media(max-height:500px){#wallSettings{top:61px;right:9px}#wallSettings summary{min-height:32px}}\n</style>');
  // Full-height walls unless the visitor saved another choice.
  replace('rn="auto";try{', 'rn="full";try{');
  // The floor plan keeps its low walls even when the overview is full height.
  for (const [view, caps, update] of [['g', 'y', 'w'], ['A', 'O', 'dt']]) {
    replace(`${view}<2&&rn!=="full"&&${update}()`, `${view}<2&&(rn!=="full"||${view}===1)&&${update}()`);
    replace(`${caps}.visible=${view}<2&&rn!=="full",${view}>1||rn==="full")`, `${caps}.visible=${view}<2&&(rn!=="full"||${view}===1),${view}>1||rn==="full"&&${view}!==1)`);
    replace(`Sl.hidden=${view}>1`, `Sl.parentElement.hidden=${view}>1`);
  }
  return source;
}
