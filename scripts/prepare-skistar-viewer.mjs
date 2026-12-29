/** Adapt UI only: never translate three.js object names or embedded model data. */
export const viewerTranslations = {
 'Pyöriteltävä Glacier A5 malli':'Interactive Glacier A5 model', 'Pyöriteltävä Glacier A4 malli':'Interactive Glacier A4 model',
 'Pyöriteltävä Glacier A6 malli':'Interactive Glacier A6 model', 'Pyöriteltävä Glacier B3 malli':'Interactive Glacier B3 model',
 'Pyöriteltävä Glacier B4 malli':'Interactive Glacier B4 model', 'Pyöriteltävä Platinum A2 malli':'Interactive Platinum A2 model',
 'Makuuparvi':'Sleeping loft', 'Suksivarasto':'Ski storage',
 'Alaparveke':'Lower balcony', 'Yläparveke':'Upper balcony', 'Parvi':'Loft',
 'Parvelta olohuoneeseen':'From loft to living room',
 'Sisänäkymät':'Interior views', 'Takka':'Fireplace', 'Pesuhuone ja WC':'Washroom and WC',
 'Avataan mallia…':'Opening model…', 'Pyöriteltävä Karhunvartija 3 malli':'Interactive Karhunvartija 3 model',
 '4 HLÖ':'4 GUESTS',
 'Karhupirtti':'Bearlodge', 'Alakerta':'Ground floor', 'Yläkerta':'Upper floor', 'Molemmat':'Both floors',
 'Pohja':'Floor plan', 'Portaat':'Stairs', 'Olohuone':'Living room', 'Näkymät':'Views',
 'Kuva havainnollistaa pohjaratkaisua. Yksityiskohdat voivat poiketa todellisuudesta.':'The model illustrates the layout. Details may differ from the actual apartment.',
 'Seinien korkeus':'Wall height', 'Seinät':'Walls', 'Matalat':'Low', 'Täyskorkeat':'Full height',
 'Säädä korkeutta katselusuunnan mukaan':'Adjust height to the viewing direction',
 'Lähennä':'Zoom in', 'Loitonna':'Zoom out', 'Palauta näkymä':'Reset view',
 'Pyöriteltävä Karhupirtin malli':'Interactive Bearlodge model', 'Pyöriteltävä huoneisto':'Interactive apartment',
 'Pyöritä vetämällä':'Drag to rotate', 'Zoomaa nipistämällä tai rullalla':'Pinch or scroll to zoom',
 'Zoomaa rullalla tai nipistämällä':'Scroll or pinch to zoom', 'Katsele ympärillesi vetämällä':'Drag to look around',
 'Kerrokset erillään':'Floors separated', 'Varastot eivät ole asiakaskäytössä':'Storage rooms are not for guest use',
 'Avataan Karhupirttiä…':'Opening Bearlodge…', 'Avataan huoneistoa…':'Opening apartment…',
 'Sisäänkäynnit':'Entrances', 'Suksihuolto':'Ski maintenance', 'Avaa suksihuoltohuone':'Open ski maintenance room',
 'Portaiden alla':'Under the stairs', 'Ruokailu':'Dining area', 'Keittiö':'Kitchen', 'TV-huone':'TV room',
 'Pesuhuone':'Washroom', 'Yläaula':'Upper hall', 'Yläkerran WC':'Upstairs WC', 'Varasto':'Storage',
 'Koko asunto':'Whole apartment', 'Yleiskuva':'Overview', 'Vaihda huoneistoa':'Change apartment',
 'Valitse näkymä':'Choose view', 'Edellinen tila':'Previous room', 'Seuraava tila':'Next room',
 'Avaa vuodesohva':'Open sofa bed', 'Sulje vuodesohva':'Close sofa bed',
 'Valitse huone pohjasta':'Select a room on the floor plan', 'Mallin avaaminen epäonnistui.':'Failed to open the model.',
 'Eteinen':'Entrance hall', 'Suihku':'Shower', 'Parveke':'Balcony', 'Kolmio 53 m²':'Two-bedroom apartment 53 m²',
 'Oleskelu':'Living area', 'Vuoteet':'Beds', 'Varastot':'Storage rooms',
 'Tekninen tila':'Utility room', 'Ei asiakaskäytössä':'Not for guest use',
 'Vuode noin 140 × 200 cm':'Bed approximately 140 × 200 cm', 'Lisäsänky noin 80 × 200 cm':'Extra bed approximately 80 × 200 cm',
};

export function prepareSkistarViewer(source, language = 'fi') {
 // Auto is always the initial mode, independent of an older saved full/low choice.
 const savedMode = /;try\{let i=localStorage\.getItem\("levi-wall-height"\);[^}]+\}catch\{\}/g;
 if (!source.match(savedMode)) throw new Error('Missing wall default marker');
 source = source.replace(savedMode, ';');
 if (language !== 'en') return source;
 const translator = `<script>(()=>{const dictionary=${JSON.stringify(viewerTranslations)};
 function translate(value){return value.split(' · ').map(part=>dictionary[part]||part.replace(/^Makuuhuone( ?\\d*)$/, 'Bedroom$1')).join(' · ')}
 function update(){observer.disconnect();const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(node.parentElement.closest('script,style'))continue;const next=translate(node.data.trim());if(next!==node.data.trim())node.data=node.data.replace(node.data.trim(),next)}for(const el of document.querySelectorAll('[aria-label],[title]'))for(const attr of ['aria-label','title']){const value=el.getAttribute(attr);if(value&&translate(value)!==value)el.setAttribute(attr,translate(value))}observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label']})}
 const observer=new MutationObserver(update);update();})();</script>`;
 const endTag = source.includes('</body>') ? '</body>' : '</html>';
 return source.replace('<html lang="fi">','<html lang="en">').replace(endTag, translator+endTag);
}

export function prepareCombinedViewer(source, karhupirtti) {
 const start = source.indexOf('const homes=') + 'const homes='.length;
 const end = source.indexOf(';\nfunction display', start);
 if (start < 12 || end < 0) throw new Error('Missing combined viewer markers');
 const homes = JSON.parse(source.slice(start, end));
 homes.karhupirtti = karhupirtti;
 const versions = Object.fromEntries(['fi','en'].map(lang=>[lang,Object.fromEntries(Object.entries(homes).map(([key,html])=>[key,prepareSkistarViewer(html,lang)]))]));
 source = source.slice(0,start)+JSON.stringify(versions).replaceAll('<','\\u003c')+source.slice(end);
 source = source.replace('<iframe id="model"', '<iframe sandbox="allow-scripts" id="model"');
 source = source.replace('<noscript>', '<p id="modelNotice">3D-mallit on tarkoitettu vain huoneistojen pohjaratkaisujen ymmärtämiseen.</p><noscript>');
 source = source.replace('</nav>', '<button id="fi" data-language="fi" aria-label="Suomi" aria-pressed="true">FI</button><button id="en" data-language="en" aria-label="English" aria-pressed="false">EN</button></nav>');
 source = source.replace("document.querySelectorAll('button')", "document.querySelectorAll('button[aria-controls]')");
 source = source.replace('function display(key){', 'let language="fi";\nfunction display(key){');
 source = source.replace('if(frame.dataset.home===key)return;', 'if(frame.dataset.home===key&&frame.dataset.language===language)return;');
 source = source.replace('frame.srcdoc=homes[key];', 'frame.dataset.language=language;\n frame.srcdoc=homes[language][key];');
 source = source.replace('fromHash();\n</script>', `document.querySelectorAll('[data-language]').forEach(button=>button.onclick=()=>{language=button.dataset.language;document.documentElement.lang=language;document.querySelector('nav').setAttribute('aria-label',language==='en'?'Choose accommodation':'Valitse majoituskohde');document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===language)));document.getElementById('karhupirtti').lastChild.textContent=language==='en'?'Bearlodge':'Karhupirtti';display(frame.dataset.home||'karhupirtti')});
 fromHash();\n</script>`);
 source = source.replace("document.documentElement.lang=language;", "document.documentElement.lang=language;document.getElementById('modelNotice').textContent=language==='en'?'The 3D models are intended only to help you understand the apartment layouts.':'3D-mallit on tarkoitettu vain huoneistojen pohjaratkaisujen ymmärtämiseen.';");
 source = source.replace('</style>', '#modelNotice{flex:none;margin:0;padding:7px 12px;text-align:center;font-size:12px;line-height:1.4;background:#fffcf6;border-top:1px solid #53432e21}@media(max-width:480px){button[data-language]{flex:0;padding:0 8px}button[aria-controls]{gap:4px}}\n</style>');
 return source;
}

/** Replace one model in a prepared viewer, preserving all other models and controls. */
export function replacePreparedViewer(source, home, apartment) {
 const start = source.indexOf('const homes=') + 'const homes='.length;
 const end = source.indexOf(';\nlet language=', start);
 if (start < 12 || end < 0) throw new Error('Missing prepared viewer markers');
 const homes = JSON.parse(source.slice(start, end));
 for (const lang of ['fi','en']) {
  if (!Object.prototype.hasOwnProperty.call(homes[lang], home)) throw new Error('Unknown apartment model');
  homes[lang][home] = prepareSkistarViewer(apartment, lang);
 }
 return source.slice(0,start)+JSON.stringify(homes).replaceAll('<','\\u003c')+source.slice(end);
}

/** Extend the prepared isolated viewer without changing the existing embedded models. */
export function addKarhunvartijaViewer(source, apartment) {
 const start = source.indexOf('const homes=') + 'const homes='.length;
 const end = source.indexOf(';\nlet language=', start);
 if (start < 12 || end < 0) throw new Error('Missing prepared viewer markers');
 const homes = JSON.parse(source.slice(start, end));
 for (const lang of ['fi','en']) homes[lang].karhunvartija3 = prepareSkistarViewer(apartment, lang);
 source = source.slice(0,start)+JSON.stringify(homes).replaceAll('<','\\u003c')+source.slice(end);
 source = source.replace('<button id="fi"', '<button type="button" id="karhunvartija3" aria-controls="model" aria-pressed="false">Karhunvartija 3</button><button id="fi"');
 // Keep all three property names and FI/EN controls readable on narrow screens.
 source = source.replace('</style>', '@media(max-width:600px){nav{flex-wrap:wrap;gap:3px}button[aria-controls]{flex:1 1 auto;padding:0 8px;font-size:12px}button[data-language]{flex:0 0 auto;min-height:34px;padding:0 10px}}\n</style>');
 source = source.replace("location.hash==='#skistar'?'skistar':'karhupirtti'", "location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti'");
 return source;
}

const glacierSelectorStyles = `#glacierUnit{pointer-events:auto;appearance:none;font:normal 21px Georgia,serif;letter-spacing:-.5px;max-width:230px;padding:4px 32px 4px 10px;border:1px solid #25534633;border-radius:8px;background-color:#fffefa;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23492f22' stroke-width='1.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center}#glacierUnit:focus-visible{outline:2px solid currentColor;outline-offset:-3px}@media(max-width:780px){#glacierUnit{font-size:16px;max-width:190px;padding-right:26px}}`;

function addGlacierSelector(source, current, options = '<option value="a4">A4 · 72 m²</option><option value="a5">A5 · 84 m²</option>') {
 if (!/<h1>[^<]+<\/h1>/.test(source)) throw new Error('Missing Glacier heading');
 source = source.replace('var go=ci("select")', 'var go=ci("#rooms select")');
 source = source.replace(/<h1>[^<]+<\/h1>/, `<select id="glacierUnit" aria-label="Vaihda huoneistoa" title="Vaihda huoneistoa">${options}</select>`);
 source = source.replace('</style>', glacierSelectorStyles+'\n</style>');
 const script = `<script>(()=>{const select=document.getElementById('glacierUnit');select.value=${JSON.stringify(current)};select.onchange=()=>window.parent.postMessage({type:'glacier-unit',unit:select.value},'*');})();</script>`;
 return source.replace('</body>', script+'</body>');
}

/** Add Glacier A4/A5 under one Glacier menu, preserving all other models. */
export function addGlacierViewer(source, a4, a5) {
 const start = source.indexOf('const homes=') + 'const homes='.length;
 const end = source.indexOf(';\nlet language=', start);
 if (start < 12 || end < 0) throw new Error('Missing prepared viewer markers');
 const homes = JSON.parse(source.slice(start, end));
 for (const lang of ['fi','en']) {
  homes[lang].glaciera4 = prepareSkistarViewer(addGlacierSelector(a4, 'a4'), lang);
  homes[lang].glaciera5 = prepareSkistarViewer(addGlacierSelector(a5, 'a5'), lang);
 }
 source = source.slice(0,start)+JSON.stringify(homes).replaceAll('<','\\u003c')+source.slice(end);
 source = source.replace('<button id="fi"', '<button type="button" id="glacier" aria-controls="model" aria-pressed="false">Glacier</button><button id="fi"');
 const oldDisplay = `function display(key){
 if(frame.dataset.home===key&&frame.dataset.language===language)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][key];
}`;
 const newDisplay = `function display(key){
 const modelKey=key==='glacier'?(frame.dataset.unit==='a5'?'glaciera5':'glaciera4'):key;
 if(frame.dataset.home===key&&frame.dataset.language===language&&frame.dataset.model===modelKey)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.model=modelKey;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][modelKey];
}`;
 if (!source.includes(oldDisplay)) throw new Error('Missing display function');
 source = source.replace(oldDisplay, newDisplay);
 source = source.replace("buttons.forEach(b=>b.onclick=()=>display(b.id));", "buttons.forEach(b=>b.onclick=()=>display(b.id));\nwindow.addEventListener('message',event=>{if(event.source!==frame.contentWindow||!event.data||event.data.type!=='glacier-unit'||!['a4','a5'].includes(event.data.unit))return;frame.dataset.unit=event.data.unit;display('glacier')});");
 const oldHash = "function fromHash(){display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 const newHash = "function fromHash(){if(location.hash==='#glaciera5'||location.hash==='#glaciera4'){frame.dataset.unit=location.hash==='#glaciera5'?'a5':'a4';display('glacier');return}display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 if (!source.includes(oldHash)) throw new Error('Missing hash function');
 source = source.replace(oldHash, newHash);
 return source;
}


const extendedGlacierOptions = [
 ['a4','A4 · 72 m²'], ['a5','A5 · 84 m²'], ['a6','A6 · 72 m²'],
 ['b3','B3 · 87 m²'], ['b4','B4 · 87 m²'],
].map(([value,label])=>`<option value="${value}">${label}</option>`).join('');

function updateExtendedGlacierSelector(source) {
 const pattern=/(<select id="glacierUnit"[^>]*>)[\s\S]*?(<\/select>)/;
 if (!pattern.test(source)) throw new Error('Missing Glacier apartment selector');
 source = source.replace(pattern,(_,open,close)=>{
  if (!open.includes('title=')) open=open.replace('aria-label="Vaihda huoneistoa"','aria-label="Vaihda huoneistoa" title="Vaihda huoneistoa"');
  return open+extendedGlacierOptions+close;
 });
 const oldStyles=/#glacierUnit\{[^}]*\}#glacierUnit:focus-visible\{[^}]*\}@media\(max-width:780px\)\{#glacierUnit\{[^}]*\}\}/;
 if (!oldStyles.test(source)) throw new Error('Missing Glacier selector styles');
 return source.replace(oldStyles,glacierSelectorStyles);
}

/** Add newly supplied models to the prepared viewer, preserving every existing model. */
export function addSuppliedApartmentViewers(source, models) {
 const start = source.indexOf('const homes=') + 'const homes='.length;
 const end = source.indexOf(';\nlet language=', start);
 if (start < 12 || end < 0) throw new Error('Missing prepared viewer markers');
 const homes = JSON.parse(source.slice(start, end));
 const glacierModels = { a4:models.a4, a6:models.a6, b3:models.b3, b4:models.b4 };
 for (const lang of ['fi','en']) {
  for (const [unit,html] of Object.entries(glacierModels)) {
   if (!html) throw new Error(`Missing Glacier ${unit} model`);
   homes[lang][`glacier${unit}`] = prepareSkistarViewer(addGlacierSelector(html,unit,extendedGlacierOptions),lang);
  }
  if (!homes[lang].glaciera5) throw new Error('Missing Glacier A5 model');
  homes[lang].glaciera5 = updateExtendedGlacierSelector(homes[lang].glaciera5);
  if (!models.platinum) throw new Error('Missing Platinum A2 model');
  homes[lang].platinum = prepareSkistarViewer(models.platinum,lang);
 }
 source = source.slice(0,start)+JSON.stringify(homes).replaceAll('<','\\u003c')+source.slice(end);
 const oldDisplay = `function display(key){
 const modelKey=key==='glacier'?(frame.dataset.unit==='a5'?'glaciera5':'glaciera4'):key;
 if(frame.dataset.home===key&&frame.dataset.language===language&&frame.dataset.model===modelKey)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.model=modelKey;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][modelKey];
}`;
 const newDisplay = `function display(key){
 const modelKey=key==='glacier'?'glacier'+(frame.dataset.unit||'a4'):key;
 if(frame.dataset.home===key&&frame.dataset.language===language&&frame.dataset.model===modelKey)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.model=modelKey;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][modelKey];
}`;
 if (!source.includes(oldDisplay)) throw new Error('Missing Glacier display function');
 source = source.replace(oldDisplay,newDisplay);
 const oldListener = "!['a4','a5'].includes(event.data.unit)";
 if (!source.includes(oldListener)) throw new Error('Missing Glacier message listener');
 source = source.replace(oldListener,"!['a4','a5','a6','b3','b4'].includes(event.data.unit)");
 const oldHash = "function fromHash(){if(location.hash==='#glaciera5'||location.hash==='#glaciera4'){frame.dataset.unit=location.hash==='#glaciera5'?'a5':'a4';display('glacier');return}display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 const newHash = "function fromHash(){const glacierHash=location.hash.match(/^#glacier(a4|a5|a6|b3|b4)$/);if(glacierHash){frame.dataset.unit=glacierHash[1];display('glacier');return}if(location.hash==='#platinum'){display('platinum');return}display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 if (!source.includes(oldHash)) throw new Error('Missing Glacier hash function');
 source = source.replace(oldHash,newHash);
 if (source.includes('id="platinum"')) throw new Error('Platinum model already added');
 source = source.replace('<button id="fi"', '<button type="button" id="platinum" aria-controls="model" aria-pressed="false">Platinum A2</button><button id="fi"');
 return source;
}
