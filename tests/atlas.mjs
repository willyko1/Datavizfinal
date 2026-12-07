import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
class Node {
 constructor(){this.children=[];this.style={};this.dataset={};this.clientWidth=1200;this.clientHeight=800}
 append(...n){this.children.push(...n)}
 replaceChildren(...n){this.children=n}
 setAttribute(k,v){this[k]=v}
 querySelector(){return this.children[0]||new Node()}
 querySelectorAll(){return []}
 getContext(){return new Proxy({},{get:(o,k)=>()=>{}})}
 blur(){} focus(){} click(){this.onclick?.()}
}
const nodes=new Map();
const document={createElement:()=>new Node(),getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)},addEventListener(){}};
const sandbox={document,window:{addEventListener(){}},Path2D:class{},Image:class{},requestAnimationFrame(){},devicePixelRatio:1};
vm.createContext(sandbox);
for(const file of ['data/areas.js','data/addresses.js','winter-scenes.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),sandbox);
const run=expr=>vm.runInContext(expr,sandbox);
assert.equal(run('addresses.length'),41102);
assert.equal(run('addresses.filter(a=>a.x!==null).length'),41091);
assert.equal(run('addresses.reduce((s,a)=>s+a.n,0)'),341824);
assert.equal(run('stats([1,1,4,6],1).rank'),25);
assert.equal(run("normalize('143 West 140th Street')"),'143 w 140 st');
run("$('search').value='143 W 140th St';results()");
assert.match(nodes.get('results').children[0].textContent,/143 West\s+140 Street/i);
nodes.get('results').children[0].click();
assert.equal(run('chosen.n'),35);assert.equal(run('z'),16);
for(const v of ['Neighborhood','Borough','NYC'])run("scope='"+v+"';renderCard()");
run("select(neighborhoods.get('BK0101'));paint();home();paint()");
assert.equal(run('chosen'),null);assert.equal(run('visible.length'),0);
console.log('Snapshot totals, geocoding, tie ranks, address search, three comparison scopes, area selection and zoom reset passed.');
const examples=run('winterScenes.map((_,i)=>addresses.find(a=>a.scene===winterScenes[i]))');
for(const [index,address] of examples.entries()){
 sandbox.example=address;
 run('select(example,false)');
 assert.equal(run('winterScenes.indexOf(chosen.scene)'),index);
 const getFigure=()=>nodes.get('card').children.find(n=>n.className==='winter-figure');
 for(const scope of ['NYC','Borough']){
  run("scope='"+scope+"';renderCard()");
  const group=scope==='NYC'?'city':'b:'+address.boro;
  const rank=run('Math.max(1,Math.round(stats(groups.get('+JSON.stringify(group)+'),chosen.n).rank))');
  assert.equal(getFigure()['aria-label'],run("chosen.scene.name+'. '+chosen.scene.caption("+rank+")"));
  assert.equal(nodes.get('card').children.at(-1),getFigure());
 }
 run('select(example,false)');
 assert.equal(run('winterScenes.indexOf(chosen.scene)'),index);
 console.log(address.name, '—', run('chosen.scene.name'));
}

const counts=run('winterScenes.map(scene=>addresses.filter(a=>a.scene===scene).length)');
assert.ok(Math.max(...counts)-Math.min(...counts)<=1);
console.log('Assigned addresses per scene:',counts.join(', '));
for (const rank of [19, 96]) {
 const scene=run("winterScenes.find(scene=>scene.name==='Snowman')");
 assert.equal(scene.caption(rank),rank+'% intact, '+(100-rank)+'% melted.');
 assert.ok(scene.drawing(rank).includes('--snow-level:'+rank+'"'));
}
