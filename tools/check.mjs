import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=await fs.readFile(path.join(root,'index.html'),'utf8');
const references=[...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map(m=>m[1]).filter(s=>!s.startsWith('#')&&!/^(?:https?:|data:|mailto:|tel:)/.test(s));
for(const ref of references){const local=path.join(root,ref.split(/[?#]/)[0]);await fs.access(local);}
const scripts=[...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(m=>m[1]);
const context=vm.createContext({window:{}});
for(const script of scripts){
  const source=await fs.readFile(path.join(root,script),'utf8');
  new vm.Script(source,{filename:script});
  if(script!=='app.js')vm.runInContext(source,context,{filename:script,timeout:5000});
}
const data=context.window.FOOD_DATA;
assert.equal(data.notes.length,590,'Expected 590 retained notes');
assert.equal(new Set(data.notes.map(n=>n.id)).size,590,'Note IDs must be unique');
assert.equal(data.notes.filter(n=>n.main).length,535,'Expected 535 preliminary analysis notes');
assert.equal(data.cases.length,5,'Expected five topics');
assert.equal(data.notes.reduce((n,x)=>n+x.loadedComments,0),6979,'Loaded comment count changed');
assert(data.notes.every(n=>n.comments.length<=5),'Website shows at most five comment snippets per note');
const covers=context.window.NOTE_COVERS||context.window.FOOD_COVERS;
// The cover registry name is discovered from the existing app implementation.
const app=await fs.readFile(path.join(root,'app.js'),'utf8');
const registries=[...app.matchAll(/window\.([A-Z_]*COVER[A-Z_]*)/g)].map(m=>m[1]);
for(const registry of new Set(registries)){
  const entries=context.window[registry];
  assert(entries&&Object.keys(entries).length>0,'Missing embedded covers: '+registry);
}
console.log(JSON.stringify({status:'passed',notes:data.notes.length,analysis_notes:535,topics:5,loaded_comments:6979,local_references:references.length,cover_registries:[...new Set(registries)]},null,2));
