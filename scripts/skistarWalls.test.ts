import { test, expect } from 'bun:test';
import { prepareSkistarViewer, addKarhunvartijaViewer, addGlacierA5Viewer, replacePreparedViewer } from './prepare-skistar-viewer.mjs';
for (const variable of ['Ui','rn']) {
 const fixture = `<html lang="fi"><body><canvas></canvas><script>let ${variable}="auto";try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(${variable}=i)}catch{}function click(){${variable}="low"}</script></body></html>`;
 test(`${variable}: Auto is the default in Finnish and English, older choices do not override it`,()=>{
  for(const language of ['fi','en']){
   const result=prepareSkistarViewer(fixture,language);
   const js=result.match(/<script>(.*?)<\/script>/s)![1];
   expect(new Function(`${js};return ${variable}`)()).toBe('auto');
   expect(new Function(`${js};click();return ${variable}`)()).toBe('low');
   expect(result).not.toContain('localStorage.getItem');
  }
 });
}
test('English translation attaches to viewers with or without an explicit body end tag',()=>{
 for(const endTag of ['</body></html>', '</html>']){
  const html='<html lang="fi"><canvas></canvas><script>let rn="auto";try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(rn=i)}catch{}</script>'+endTag;
  const result=prepareSkistarViewer(html,'en');
  expect(result).toContain('<html lang="en">');
  expect(result).toContain('new MutationObserver(update)');
  expect(result).toContain('"Koko asunto":"Whole apartment"');
 }
});
test('Replacing Karhupirtti preserves the other models and Auto in both languages',()=>{
 const homes={fi:{karhupirtti:'OLD_FI',skistar:'SKI_FI',karhunvartija3:'KV_FI'},en:{karhupirtti:'OLD_EN',skistar:'SKI_EN',karhunvartija3:'KV_EN'}};
 const tail=';\nlet language="fi";</script>';
 const source=`<script>const homes=${JSON.stringify(homes)}${tail}`;
 const apartment='<html lang="fi"><body><script>let Ui="auto";try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(Ui=i)}catch{}</script><div class="roomTag">Suksihuolto</div></body></html>';
 const result=replacePreparedViewer(source,'karhupirtti',apartment);
 const updated=JSON.parse(result.split('const homes=')[1].split(';\nlet language=')[0]);
 for(const lang of ['fi','en']){
  expect(updated[lang].skistar).toBe(homes[lang].skistar);
  expect(updated[lang].karhunvartija3).toBe(homes[lang].karhunvartija3);
  expect(updated[lang].karhupirtti).toContain('class="roomTag"');
  expect(updated[lang].karhupirtti).not.toContain('localStorage.getItem');
  expect(new Function(updated[lang].karhupirtti.match(/<script>(.*?)<\/script>/s)[1]+';return Ui')()).toBe('auto');
 }
 expect(updated.en.karhupirtti).toContain('lang="en"');
 expect(result.endsWith(tail)).toBe(true);
 expect(()=>replacePreparedViewer(source,'unknown',apartment)).toThrow('Unknown apartment model');
});
test('Karhunvartija is selectable in both languages without altering earlier models',()=>{
 const homes={fi:{karhupirtti:'BEAR_FI',skistar:'SKI_FI'},en:{karhupirtti:'BEAR_EN',skistar:'SKI_EN'}};
 const source=`<style></style><button id="fi"></button><script>const homes=${JSON.stringify(homes)};\nlet language="fi";</script>`;
 const apartment='<html lang="fi"><body><script>let Ui="auto";try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(Ui=i)}catch{}</script></body></html>';
 const result=addKarhunvartijaViewer(source,apartment);
 const updated=JSON.parse(result.split('const homes=')[1].split(';\nlet language=')[0]);
 for(const lang of ['fi','en']){
  expect(updated[lang].skistar).toBe(homes[lang].skistar);
  expect(updated[lang].karhupirtti).toBe(homes[lang].karhupirtti);
  expect(updated[lang].karhunvartija3).toContain('Ui="auto";');
  expect(updated[lang].karhunvartija3).not.toContain('localStorage.getItem');
 }
 expect(updated.en.karhunvartija3).toContain('lang="en"');
 expect(result).toContain('id="karhunvartija3" aria-controls="model"');
});
test('Glacier A5 preserves existing models and defaults to Auto in both languages',()=>{
 const homes={fi:{karhupirtti:'BEAR_FI',skistar:'SKI_FI',karhunvartija3:'KV_FI'},en:{karhupirtti:'BEAR_EN',skistar:'SKI_EN',karhunvartija3:'KV_EN'}};
 const source=`<button id="fi"></button><script>const homes=${JSON.stringify(homes)};\nlet language="fi";function fromHash(){display(location.hash==='#karhunvartija3'?'karhunvartija3':'karhupirtti')}</script>`;
 const apartment='<html lang="fi"><body><script>let Ui="auto";try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(Ui=i)}catch{}</script></body></html>';
 const result=addGlacierA5Viewer(source,apartment);
 const updated=JSON.parse(result.split('const homes=')[1].split(';\nlet language=')[0]);
 for(const lang of ['fi','en']){
  for(const key of Object.keys(homes[lang])) expect(updated[lang][key]).toBe(homes[lang][key]);
  expect(updated[lang].glaciera5).not.toContain('localStorage.getItem');
  expect(new Function(updated[lang].glaciera5.match(/<script>(.*?)<\/script>/s)[1]+';return Ui')()).toBe('auto');
 }
 expect(updated.en.glaciera5).toContain('lang="en"');
 expect(updated.en.glaciera5).toContain('"Parvi":"Loft"');
 expect(result).toContain('id="glaciera5" aria-controls="model"');
 expect(result).toContain("location.hash==='#glaciera5'?'glaciera5'");
});
