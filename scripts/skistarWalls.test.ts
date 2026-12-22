import { test, expect } from 'bun:test';
import { prepareSkistarViewer } from './prepare-skistar-viewer.mjs';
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
