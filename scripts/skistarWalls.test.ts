import { test, expect } from 'bun:test';
import { prepareSkistarViewer, addKarhunvartijaViewer, addGlacierViewer, addSuppliedApartmentViewers, replacePreparedViewer } from './prepare-skistar-viewer.mjs';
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
test('Glacier A4 and A5 share one Glacier menu and preserve other models',()=>{
 const homes={fi:{karhupirtti:'BEAR_FI',skistar:'SKI_FI',karhunvartija3:'KV_FI'},en:{karhupirtti:'BEAR_EN',skistar:'SKI_EN',karhunvartija3:'KV_EN'}};
 const display=`function display(key){
 if(frame.dataset.home===key&&frame.dataset.language===language)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][key];
}`;
 const hash="function fromHash(){display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 const source=`<style></style><button id="fi"></button><script>const homes=${JSON.stringify(homes)};\nlet language="fi";\n${display}\nbuttons.forEach(b=>b.onclick=()=>display(b.id));\n${hash}</script>`;
 const apartment=(name)=>`<html lang="fi"><head><style></style></head><body><h1>${name}</h1><script>function ci(){return {}};let Ui="auto";var go=ci("select");try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(Ui=i)}catch{}</script></body></html>`;
 const result=addGlacierViewer(source,apartment('Glacier A4'),apartment('Penthouse A5'));
 const updated=JSON.parse(result.split('const homes=')[1].split(';\nlet language=')[0]);
 for(const lang of ['fi','en']){
  for(const key of Object.keys(homes[lang])) expect(updated[lang][key]).toBe(homes[lang][key]);
  for(const [key,current] of [['glaciera4','a4'],['glaciera5','a5']]){
   expect(updated[lang][key]).toContain('id="glacierUnit"');
   expect(updated[lang][key]).toContain('var go=ci("#rooms select")');
   expect(updated[lang][key]).toContain(`select.value=${JSON.stringify(current)}`);
   expect(updated[lang][key]).not.toContain('localStorage.getItem');
   expect(new Function(updated[lang][key].match(/<script>(.*?)<\/script>/s)[1]+';return Ui')()).toBe('auto');
  }
  expect(updated[lang].glaciera4).toContain('A4 · 72 m²');
  expect(updated[lang].glaciera5).toContain('A5 · 84 m²');
 }
 expect(updated.en.glaciera4).toContain('lang="en"');
 expect(updated.en.glaciera4).toContain('Interactive Glacier A4 model');
 expect(updated.en.glaciera4).toContain('Change apartment');
 expect(result).toContain('id="glacier" aria-controls="model"');
 expect(result).toContain("modelKey=key==='glacier'");
 expect(result).toContain("event.data.type!=='glacier-unit'");
 expect(result).toContain("location.hash==='#glaciera5'");
});

test('New Glacier units and Platinum join the prepared viewer without replacing earlier models',()=>{
 const homes={fi:{karhupirtti:'BEAR_FI',skistar:'SKI_FI',karhunvartija3:'KV_FI'},en:{karhupirtti:'BEAR_EN',skistar:'SKI_EN',karhunvartija3:'KV_EN'}};
 const display=`function display(key){
 if(frame.dataset.home===key&&frame.dataset.language===language)return;
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.id===key)));
 frame.title=document.getElementById(key).textContent+' 3D';
 frame.dataset.home=key;
 frame.dataset.language=language;
 frame.srcdoc=homes[language][key];
}`;
 const hash="function fromHash(){display(location.hash==='#karhunvartija3'?'karhunvartija3':location.hash==='#skistar'?'skistar':'karhupirtti')}";
 const source=`<style></style><button id="fi"></button><script>const homes=${JSON.stringify(homes)};\nlet language="fi";\n${display}\nbuttons.forEach(b=>b.onclick=()=>display(b.id));\n${hash}</script>`;
 const model=(name)=>`<html lang="fi"><head><style></style></head><body><h1>${name}</h1><script>function ci(){return {}};let Ui="auto";var go=ci("select");try{let i=localStorage.getItem("levi-wall-height");buttons.some(t=>t.dataset.wall===i)&&(Ui=i)}catch{}</script></body></html>`;
 const base=addGlacierViewer(source,model('Glacier A4'),model('Glacier A5'));
 const result=addSuppliedApartmentViewers(base,{a4:model('Glacier A4'),a6:model('Glacier A6'),b3:model('Glacier B3'),b4:model('Glacier B4'),platinum:model('Platinum A2')});
 const updated=JSON.parse(result.split('const homes=')[1].split(';\nlet language=')[0]);
 for(const lang of ['fi','en']){
  for(const unit of ['a4','a5','a6','b3','b4']){
   expect(updated[lang][`glacier${unit}`]).toContain(`select.value=${JSON.stringify(unit)}`);
   expect(updated[lang][`glacier${unit}`]).toContain('A6 · 72 m²');
   expect(updated[lang][`glacier${unit}`]).toContain('B4 · 87 m²');
  }
  expect(updated[lang].platinum).toContain('Platinum A2');
  expect(updated[lang].skistar).toBe(homes[lang].skistar);
  expect(updated[lang].karhupirtti).toBe(homes[lang].karhupirtti);
 }
 expect(result).toContain('id="platinum" aria-controls="model"');
 expect(result).toContain("key==='glacier'?'glacier'+(frame.dataset.unit||'a4')");
 expect(result).toContain("!['a4','a5','a6','b3','b4'].includes(event.data.unit)");
 expect(result).toContain('/^#glacier(a4|a5|a6|b3|b4)$/');
});
