'use strict';
const $ = id => document.getElementById(id);
const map = $('map');
const ctx = map.getContext('2d');
const format = n => n.toLocaleString('en-US');
const normalize = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
  .replace(/\b(street|avenue|road|place|boulevard|drive|east|west|north|south)\b/g,
    s=>({street:'st',avenue:'ave',road:'rd',place:'pl',boulevard:'blvd',drive:'dr',east:'e',west:'w',north:'n',south:'s'})[s]).replace(/(\d+)(st|nd|rd|th)\b/g,'$1');
const groups = new Map();
const neighborhoods = new Map(window.areas.map(([id,name,boro,path,bounds])=>
  [id,{id,name,boro,path:new Path2D(path),bounds,search:normalize(name),kind:'area'}]));
function add(key,value){if(!groups.has(key))groups.set(key,[]);groups.get(key).push(value)}
const addresses = window.addresses.map(([name,boro,area,point,n,zip])=>{
  add('city',n);add('b:'+boro,n);if(neighborhoods.has(area))add('a:'+area,n);
  return {name,boro,area,n,zip,search:normalize(name+' '+boro+' '+zip),kind:'address',
    x:point?(point[0]+74.27)*2050:null,y:point?(40.925-point[1])*2700:null};
});
for(const list of groups.values())list.sort((a,b)=>a-b);
for(const area of neighborhoods.values()){
  const list=groups.get('a:'+area.id)||[];
  area.count=list.length;
  if(list.length){
    area.n=(list[Math.floor((list.length-1)/2)]+list[Math.floor(list.length/2)])/2;
    add('areas:city',area.n);add('areas:'+area.boro,area.n);
  }
}
for(const [key,list] of groups)if(key.startsWith('areas:'))list.sort((a,b)=>a-b);
function bound(a,n,upper){
  let lo=0,hi=a.length;
  while(lo<hi){const mid=(lo+hi)>>1;if(a[mid]<n||(upper&&a[mid]===n))lo=mid+1;else hi=mid}
  return lo;
}
function stats(list,n){const below=bound(list,n,false),equal=bound(list,n,true)-below;
  return {below,equal,rank:100*(below+equal/2)/list.length};}
const W=1200,H=1190,texture=new Image();
let width=0,height=0,fit=1,z=1,cx=W/2,cy=H/2,pending=false,chosen=null,scope='NYC';
const scale=()=>fit*z;
function screen(x,y){return [(x-cx)*scale()+width/2,(y-cy)*scale()+height/2]}
function world(x,y){return [(x-width/2)/scale()+cx,(y-height/2)/scale()+cy]}
function constrain(){cx=Math.max(0,Math.min(W,cx));cy=Math.max(0,Math.min(H,cy))}
function update(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;paint()})}}
function resize(){
  width=map.clientWidth;height=map.clientHeight;const dpr=Math.min(devicePixelRatio||1,2);
  map.width=Math.round(width*dpr);map.height=Math.round(height*dpr);
  fit=Math.min((width-24)/W,(height-(width<720?165:56))/H);
  ctx.setTransform(dpr,0,0,dpr,0,0);update();
}
const palette=['#f37865','#ed9877','#e4c6a5','#b3cfbc','#77b6c3','#548bb7','#465da3','#343f83'];
for(const a of addresses){a.color=palette[Math.min(7,Math.floor(stats(groups.get('city'),a.n).rank*0.08))]}
const labels=[['THE BRONX',-73.865,40.858],['QUEENS',-73.806,40.731],['BROOKLYN',-73.945,40.655],['MANHATTAN',-73.974,40.785],['STATEN ISLAND',-74.147,40.581]];
// StreetEasy medianAskingRent_OneBd, latest published month in the downloaded release.
const rents={
 "BK0101": 4700.0,
 "BK0102": 4695.0,
 "BK0201": 4635.0,
 "BK0202": 4679.0,
 "BK0203": 4453.0,
 "BK0204": 3950.0,
 "BK0301": 3220.0,
 "BK0302": 3220.0,
 "BK0401": 3200.0,
 "BK0402": 3200.0,
 "BK0502": 3195.0,
 "BK0503": 3195.0,
 "BK0505": 3195.0,
 "BK0601": 4300.0,
 "BK0602": 4000.0,
 "BK0701": 3350.0,
 "BK0702": 2400.0,
 "BK0703": 2400.0,
 "BK0801": 4600.0,
 "BK0802": 3400.0,
 "BK0901": 3400.0,
 "BK0902": 3000.0,
 "BK1001": 2300.0,
 "BK1002": 2100.0,
 "BK1101": 2150.0,
 "BK1102": 2100.0,
 "BK1103": 2275.0,
 "BK1201": 2350.0,
 "BK1202": 2300.0,
 "BK1203": 2498.0,
 "BK1204": 2690.0,
 "BK1301": 2275.0,
 "BK1302": 3150.0,
 "BK1303": 2500.0,
 "BK1401": 2995.0,
 "BK1402": 2772.5,
 "BK1403": 2690.0,
 "BK1501": 2275.0,
 "BK1503": 2437.0,
 "BK1602": 2000.0,
 "BK1701": 2799.0,
 "BK1702": 2799.0,
 "BK1703": 2799.0,
 "BK1704": 2799.0,
 "BK1801": 1850.0,
 "BK1802": 2100.0,
 "BK1803": 2000.0,
 "BX0101": 2999.0,
 "BX0102": 1650.0,
 "BX0303": 1950.0,
 "BX0401": 3050.0,
 "BX0402": 2150.0,
 "BX0501": 1949.5,
 "BX0602": 2000.0,
 "BX0603": 2200.0,
 "BX0701": 1947.0,
 "BX0702": 1933.0,
 "BX0703": 2000.0,
 "BX0802": 2350.0,
 "BX0803": 2832.0,
 "BX0901": 2000.0,
 "BX0902": 2000.0,
 "BX0903": 2571.0,
 "BX0904": 2500.0,
 "BX1002": 2000.0,
 "BX1003": 2200.0,
 "BX1101": 2000.0,
 "BX1102": 2099.0,
 "BX1201": 2295.0,
 "BX1203": 1896.5,
 "MN0101": 5427.5,
 "MN0102": 6047.5,
 "MN0201": 4272.5,
 "MN0202": 6100.0,
 "MN0203": 5495.0,
 "MN0301": 3250.0,
 "MN0302": 4495.0,
 "MN0303": 4100.0,
 "MN0401": 6181.0,
 "MN0501": 5850.0,
 "MN0502": 5229.0,
 "MN0701": 4956.0,
 "MN0702": 4956.0,
 "MN0703": 4956.0,
 "MN0801": 4393.5,
 "MN0802": 4500.0,
 "MN0803": 4500.0,
 "MN0901": 3900.0,
 "MN0902": 3595.0,
 "MN0903": 2695.0,
 "MN1101": 3100.0,
 "MN1102": 3100.0,
 "MN1201": 2700.0,
 "MN1202": 2700.0,
 "MN1203": 2550.0,
 "QN0101": 3000.0,
 "QN0103": 3000.0,
 "QN0104": 2800.0,
 "QN0201": 4380.0,
 "QN0202": 2695.0,
 "QN0203": 2600.0,
 "QN0301": 2600.0,
 "QN0302": 1900.0,
 "QN0303": 2095.0,
 "QN0401": 2450.0,
 "QN0402": 2650.0,
 "QN0501": 2450.0,
 "QN0502": 2949.0,
 "QN0503": 1900.0,
 "QN0504": 2050.0,
 "QN0601": 2700.0,
 "QN0602": 2650.0,
 "QN0701": 2000.0,
 "QN0702": 2350.0,
 "QN0703": 2470.0,
 "QN0707": 2400.0,
 "QN0801": 2385.0,
 "QN0803": 2350.0,
 "QN0804": 2350.0,
 "QN0805": 2075.0,
 "QN0901": 2598.0,
 "QN0902": 2000.0,
 "QN0903": 2050.0,
 "QN0904": 2385.0,
 "QN0905": 2300.0,
 "QN1002": 2385.0,
 "QN1003": 2100.0,
 "QN1101": 2100.0,
 "QN1102": 2575.0,
 "QN1103": 3675.0,
 "QN1104": 2400.0,
 "QN1201": 2700.0,
 "QN1206": 2195.0,
 "QN1301": 2925.0,
 "QN1302": 2295.0,
 "QN1303": 2243.0
};
const boroughRents={"Bronx": 2800.0, "Brooklyn": 3500.0, "Manhattan": 4936.0, "Queens": 2900.0, "Staten Island": 2195.0};
const residential=a=>a&&Number(a.id.slice(-2))<50;
const rentValues=Object.values(rents).sort((a,b)=>a-b);
const rentRank=value=>stats(rentValues,value).rank/100;
let rentTexture;
function buildRentTexture(){
 const step=3, layer=document.createElement('canvas');
 layer.width=Math.ceil(W/step);layer.height=Math.ceil(H/step);
 const g=layer.getContext('2d',{willReadFrequently:true});
 const samples=new Map(), codes=new Map();
 g.scale(1/step,1/step);
 for(const a of neighborhoods.values()){
  const [l,t,r,b]=a.bounds;
  if(residential(a)){
   if(!samples.has(a.boro)){samples.set(a.boro,[]);codes.set(codes.size+1,a.boro)}
   if(rents[a.id])samples.get(a.boro).push({x:(l+r)/2,y:(t+b)/2,rank:rentRank(rents[a.id])});
   g.fillStyle='rgb('+[...codes.keys()].find(k=>codes.get(k)===a.boro)+',0,0)';
  }else g.fillStyle='#ffff00';
  g.fill(a.path,'evenodd');
 }
 const raster=g.getImageData(0,0,layer.width,layer.height),pixels=raster.data;
 const stops=[[52,63,131],[84,139,183],[219,212,194],[237,152,119],[243,96,80]];
 for(let i=0;i<pixels.length;i+=4){
  if(!pixels[i+3])continue;
  const points=pixels[i+1]===0&&samples.get(codes.get(pixels[i]));
  if(!points){pixels.set([102,105,112],i);continue}
  const x=((i/4)%layer.width+.5)*step,y=(Math.floor(i/4/layer.width)+.5)*step;
  let total=0,weights=0;
  for(const p of points){
   const d2=(x-p.x)**2+(y-p.y)**2+1,w=1/(d2*d2);
   total+=p.rank*w;weights+=w;
  }
  const pos=Math.max(0,Math.min(4,(weights?total/weights:rentRank(boroughRents[codes.get(pixels[i])]))*4)),j=Math.min(3,Math.floor(pos));
  for(let c=0;c<3;c++)pixels[i+c]=stops[j][c]+(pos-j)*(stops[j+1][c]-stops[j][c]);
 }
 g.putImageData(raster,0,0);
 return layer;
}
let rentMode=false;
function setLayer(showRent){
 rentMode=showRent;
 $('season').textContent=showRent?'STREETEASY · RECENT RENTS':'OCT 2025 — MAY 2026';
 if(chosen)renderCard();
 if(showRent&&!rentTexture)rentTexture=buildRentTexture();
 document.body.classList.toggle('rent-mode',showRent);
 $('heatLayer').setAttribute('aria-pressed',String(!showRent));
 $('rentLayer').setAttribute('aria-pressed',String(showRent));
 const key=document.querySelector('.key');
 key.querySelector('div').textContent=showRent?'Neighborhood asking rents':'Heat & hot-water reports';
 key.querySelector('small').replaceChildren(showRent?'LOWER':'FEWER',element('span',showRent?'HIGHER':'MORE'));
 key.querySelector('p').replaceChildren(element('i',''),showRent?' Outside residential areas':' Sparse data');
 update();
}
$('heatLayer').onclick=()=>setLayer(false);
$('rentLayer').onclick=()=>setLayer(true);
let visible=[];
function paint(){
  ctx.clearRect(0,0,width,height);
  ctx.strokeStyle='#ffffff06';ctx.lineWidth=1;ctx.beginPath();
  for(let x=width/2%44;x<width;x+=44){ctx.moveTo(x,0);ctx.lineTo(x,height)}
  for(let y=height/2%44;y<height;y+=44){ctx.moveTo(0,y);ctx.lineTo(width,y)}ctx.stroke();
  ctx.save();let [ox,oy]=screen(0,0);ctx.translate(ox,oy);ctx.scale(scale(),scale());
  if(!rentMode&&texture.complete&&texture.naturalWidth)ctx.drawImage(texture,0,0,W,H);
  if(rentMode)ctx.drawImage(rentTexture,0,0,rentTexture.width*3,rentTexture.height*3);
  const [left,top]=world(-10,-10),[right,bottom]=world(width+10,height+10);
  for(const a of neighborhoods.values()){
    const [l,t,r,b]=a.bounds;if(l>right||r<left||t>bottom||b<top)continue;
    ctx.lineWidth=(chosen===a?2:.65)/scale();ctx.strokeStyle=chosen===a?'#fff4de':'#131d3260';ctx.stroke(a.path);
  }
  ctx.restore();visible=[];
  if(!rentMode&&z>=6){
    for(const a of addresses){if(a.x===null||a.x<left||a.x>right||a.y<top||a.y>bottom)continue;
      let [x,y]=screen(a.x,a.y);visible.push([a,x,y]);ctx.beginPath();ctx.arc(x,y,z>=15?4.5:3,0,Math.PI*2);
      ctx.fillStyle=a.color;ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle='#212537';ctx.stroke()}
  }
  function label(name,x,y,size){ctx.font='600 '+size+'px Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#131821ad';ctx.strokeText(name,x,y);ctx.fillStyle='#fff8e8';ctx.fillText(name,x,y)}
  if(z<3.5)for(const [s,lon,lat] of labels){const [x,y]=screen((lon+74.27)*2050,(40.925-lat)*2700);label(s,x,y,width<600?10:13)}
  if(z>=12){
   const occupied=[];
   for(const [a,x,y] of visible){if(x<55||x>width-55||y<35||y>height-22||occupied.some(v=>Math.abs(v[0]-x)<132&&Math.abs(v[1]-y)<44))continue;
    const street=a.name.replace(/^\S+\s+/,'');if(!street)continue;
    label(street,x,y-9,11);occupied.push([x,y])}
  }
  if(z>=3.5&&(rentMode||z<6)){const occupied=[];for(const a of neighborhoods.values()){if(!a.count&&!rentMode)continue;const [l,t,r,b]=a.bounds,[x,y]=screen((l+r)/2,(t+b)/2);
    if(x<20||x>width-20||y<20||y>height-20||occupied.some(v=>Math.abs(x-v[0])<135&&Math.abs(y-v[1])<32))continue;
    label(a.name,x,y,12);occupied.push([x,y])}}
  if(!rentMode&&chosen&&chosen.kind!=='area'&&chosen.x!==null){const [x,y]=screen(chosen.x,chosen.y);ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.lineWidth=3;ctx.strokeStyle='white';ctx.stroke()}
  $('hint').textContent=rentMode?'Tap a neighborhood for rent':z<6?'Zoom in to see buildings':'Tap a building';
}
function zoomTo(next,x=width/2,y=height/2){
  const [wx,wy]=world(x,y);z=Math.max(.85,Math.min(70,next));
  cx=wx-(x-width/2)/scale();cy=wy-(y-height/2)/scale();constrain();update();
}
function center(x,y,level){z=Math.max(1,Math.min(70,level));cx=x;cy=y;constrain();update()}
function hideCard(){chosen=null;$('card').hidden=true;update()}
function home(){hideCard();$('search').value='';$('results').hidden=true;center(W/2,H/2,1)}
function select(a,fly=true){
 ++lookupVersion;
 chosen=a;scope='NYC';$('results').hidden=true;$('search').blur();
 if(fly&&a.kind!=='area'&&a.x!==null)center(a.x,a.y,16);
 if(fly&&a.kind==='area'){const [l,t,r,b]=a.bounds;center((l+r)/2,(t+b)/2,Math.min(width/(r-l+25),height/(b-t+25))*.6/fit)}
 renderCard();update();
}
function element(tag,content,cls){const node=document.createElement(tag);node.textContent=content;if(cls)node.className=cls;return node}
const winterLines = {
 warm: [
  ['Look at you, ', '! The puffer can stay by the door.'],
  ['Wait, ', '? You might get to wear shorts indoors.'],
  ['You made the ', '! Guess the radiator showed up to work.'],
  ['Oh, you’re ', '? The blanket is mostly for vibes.'],
  ['Okay, ', '! Your toes might make it to March.'],
  ['You’re ', ', so yeah, you can probably take your coat off.']
 ],
 middle: [
  ['You landed in the ', '. Keep the hoodie within reach.'],
  ['Hmm, ', '? Could go either way. Keep the receipt on that space heater.'],
  ['So you’re ', '… is your radiator working part-time?'],
  ['Call it ', '. I’d keep a second blanket on standby.'],
  ['Oh, ', '? Socks in bed are on the table.'],
  ['You’re ', '. Depends how much you trust that radiator.']
 ],
 cold: [
  ['Oh… you’re ', ' 😭 You’re wearing the puffer to bed.'],
  ['You’re ', '? “Heat included” is doing a lot of work here.'],
  ['Hold up, ', '? Is your radiator just decorative?'],
  ['You’re ', '?! Your fridge might be warmer.'],
  ['Oh… you’re ', '? Might as well sleep on the sidewalk 😭'],
  ['Oof, ', '. Hope you like sleeping in jeans.']
 ]
};
function winterLine(location, rank) {
 const lines = rank <= 30 ? winterLines.warm : rank >= 75 ? winterLines.cold : winterLines.middle;
 const key = [location.kind, location.boro, location.name, location.zip].join('|');
 let hash = 2166136261;
 for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
 return lines[(hash >>> 0) % lines.length];
}
function renderCard(){
 const a=chosen,card=$('card');card.replaceChildren();card.hidden=false;
 const close=element('button','×','close');close.setAttribute('aria-label','Close building or neighborhood');close.onclick=hideCard;card.append(close);
 const area=a.kind==='area',near=neighborhoods.get(a.area);
 if(rentMode){
  const location=area?a:near;
  card.append(element('small',location?.boro||a.boro),element('h2',location?.name||'Neighborhood unavailable'));
  if(residential(location))card.append(element('p',location.boro==='Staten Island'?'Borough-wide rent estimate':rents[location.id]?'Based on local StreetEasy asking rents':'Estimated from nearby neighborhoods'));
  else card.append(element('p','No residential rent estimate.'));
  return;
 }
 card.append(element('small',area?'NEIGHBORHOOD':near?.name||a.boro),element('h2',a.name));
 if(a.neighborOf)card.append(element('p',a.neighborOf+' isn’t in the dataset. Your closest neighbor with reports is '+a.name+'.','muted'));
 if(a.kind==='directory'){card.append(element('p','No matched heat reports.'),element('p','NYC recognizes this address, but it has no matching entry in the season snapshot. Alternate addresses can have separate records.','muted'));return}
 if(area&&!a.count){card.append(element('p','No matched reporting addresses in this area.'));return}
 const options=area?['Borough','NYC']:[...(near?['Neighborhood']:[]),'Borough','NYC'];
 const groupKey=area?'areas:'+(scope==='NYC'?'city':a.boro):scope==='NYC'?'city':scope==='Borough'?'b:'+a.boro:'a:'+a.area;
 const cohort=groups.get(groupKey),metric=a.n;
 const rank=stats(cohort,metric).rank;
 const place=scope==='NYC'?'NYC':scope==='Borough'?a.boro:near.name;
 if(cohort.length>1){
  const top=Math.max(1,Math.round(rank));
  const [opening, punchline]=winterLine(a,rank);
  const headline=element('p',opening);
  const percent=element('strong','top '+top+'%');
  percent.style.cssText='display:inline-block;font-size:1.35em;letter-spacing:-.045em';
  // Darker map shades keep the rank legible on the cream result card.
  const rankInk=['#ad302c','#a33c2c','#8f4934','#765743','#526571','#396581','#335993','#263e81'];
  percent.style.color=rankInk[Math.min(7,Math.floor(rank*0.08))];
  headline.style.cssText='font-size:26px;line-height:1.15;margin:14px 0 4px;font-weight:600';
  headline.append(percent,' in '+place+punchline);
  card.append(headline,element('small',area?'FOR FEWEST REPORTS PER REPORTING ADDRESS (MEDIAN)':'FOR FEWEST HEAT & HOT-WATER REPORTS'));
 }
 card.append(element('p',area?format(metric)+' median reports per reporting address.':format(metric)+' heat / hot-water report'+(metric===1?'':'s')+' in the 2025–26 heat season.'));
 const switches=element('div','','switch');
 for(const v of options){const btn=element('button',v);btn.setAttribute('aria-pressed',String(scope===v));btn.onclick=()=>{scope=v;renderCard();[...card.querySelectorAll('.switch button')].find(x=>x.textContent===v)?.focus()};switches.append(btn)}card.append(switches);
 const bar=element('div','','scale'),tick=element('i','');tick.style.left='calc('+rank+'% - 2px)';bar.append(tick);card.append(bar);
 card.append(element('p',cohort.length>1?'Compared with '+format(cohort.length)+(area?' neighborhoods in ':' reporting addresses in ')+place+'.':'Only one match in this group.','muted'));
 if(!area&&a.x===null)card.append(element('small','Coordinates unavailable'));
}
let lookupVersion=0;
function selectDirectoryAddress(feature){
 const p=feature.properties,[lon,lat]=feature.geometry.coordinates;
 const name=p.housenumber+' '+p.street;
 if(rentMode){
  const x=(lon+74.27)*2050,y=(40.925-lat)*2700;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  const area=[...neighborhoods.values()].find(a=>ctx.isPointInPath(a.path,x,y,'evenodd'));
  ctx.restore();
  if(area)select(area);else select({kind:'directory',name,boro:p.borough,x,y});
  return;
 }
 const streetKey=normalize(name);
 const exact=addresses.find(a=>normalize(a.name)===streetKey &&
   (p.postalcode ? a.zip===p.postalcode : a.boro===p.borough));
 if(exact){select(exact);return}
 const radians=Math.PI/180;
 const cosLat=Math.cos(lat*radians);
 let nearest=null,best=Infinity;
 for(const a of addresses){
  if(!Number.isFinite(a.x)||!Number.isFinite(a.y))continue;
  const latitude=40.925-a.y/2700,longitude=a.x/2050-74.27;
  const distance=Math.sin((latitude-lat)*radians/2)**2+
    cosLat*Math.cos(latitude*radians)*Math.sin((longitude-lon)*radians/2)**2;
  if(distance<best){best=distance;nearest=a}
 }
 if(nearest)select({...nearest,neighborOf:name});
 else select({kind:'directory',name,boro:p.borough,x:(lon+74.27)*2050,y:(40.925-lat)*2700});
}
async function directoryLookup(query,box){
 const version=++lookupVersion;
 box.hidden=false;box.replaceChildren(element('p','Finding that NYC address…'));
 try{
  const url=new URL('https://geosearch.planninglabs.nyc/v2/search');
  url.searchParams.set('text',query);url.searchParams.set('size','5');
  const response=await fetch(url);
  if(!response.ok)throw Error();
  const {features}=await response.json();if(version!==lookupVersion||box.hidden)return;
  const candidates=(features||[]).filter(({properties:p,geometry})=>{
   const [lon,lat]=geometry?.coordinates||[];
   return p?.housenumber===query.trim().split(/\s+/)[0]&&p.street&&lon>=-74.27&&lon<=-73.69&&lat>=40.48&&lat<=40.93;
  });
  const q=normalize(query);
  const sameStreet=candidates.filter(({properties:p})=>{
   const street=normalize(p.housenumber+' '+p.street);
   return q===street||q.startsWith(street+' ');
  });
  const matches=sameStreet.length?sameStreet:candidates;
  if(matches.length===1){selectDirectoryAddress(matches[0]);return}
  box.replaceChildren();
  for(const f of matches){
   const p=f.properties,btn=element('button',p.housenumber+' '+p.street);
   btn.append(element('small',p.label||p.borough));
   btn.onclick=()=>selectDirectoryAddress(f);box.append(btn);
  }
  if(!matches.length)box.append(element('p','No directory match. Try the house number, street and borough.'));
 }catch{if(version===lookupVersion)box.replaceChildren(element('p','NYC address lookup is unavailable. Try again in a moment.'))}
}
function results(){
 ++lookupVersion;
 const q=normalize($('search').value),box=$('results');box.replaceChildren();box.hidden=!q;if(!q)return;
 const aliases={'bed stuy':'bedford stuyvesant','bedstuy':'bedford stuyvesant','lic':'long island city'};
 const terms=(aliases[q]||q).split(' '),match=s=>terms.every(t=>s.includes(t));
 const areas=[...neighborhoods.values()].filter(a=>match(a.search)).slice(0,4);
 const found=addresses.filter(a=>match(a.search)).sort((a,b)=>Number(b.search.startsWith(q))-Number(a.search.startsWith(q))||a.name.localeCompare(b.name)).slice(0,8-areas.length);
 for(const a of [...areas,...found]){const btn=element('button',a.name);btn.append(element('small',(a.kind==='area'?'Neighborhood':a.zip||'Address')+' · '+a.boro));btn.onclick=()=>select(a);box.append(btn)}
 if(!box.children.length&&!/^\d/.test(q))box.append(element('p','No reporting address matches that search.'));
 if(/^\d/.test(q)){const lookup=element('button','Look up in NYC address directory ↗');lookup.onclick=()=>directoryLookup($('search').value,box);if(found.some(a=>normalize(a.name)===q))box.append(lookup);else box.prepend(lookup)}
}
$('search').oninput=results;$('search').onfocus=results;
$('form').onsubmit=e=>{e.preventDefault();$('results').querySelector('button')?.click()};
$('search').onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();$('results').querySelector('button')?.focus()}};
$('results').onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling)?.focus()}};
$('plus').onclick=()=>zoomTo(z*1.7);$('minus').onclick=()=>zoomTo(z/1.7);$('home').onclick=home;
$('about').onclick=()=>$('info').showModal();$('info').querySelector('button').onclick=()=>$('info').close();
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('results').hidden=true;hideCard()}if(e.key==='/'&&document.activeElement!==$('search')&&!$('info').open){e.preventDefault();$('search').focus()}});
map.onkeydown=e=>{const k=e.key;if(k==='+'||k==='=')zoomTo(z*1.5);else if(k==='-')zoomTo(z/1.5);else if(k.startsWith('Arrow')){e.preventDefault();cx+=({'ArrowLeft':-75,'ArrowRight':75}[k]||0)/scale();cy+=({'ArrowUp':-75,'ArrowDown':75}[k]||0)/scale();constrain();update()}};
map.onwheel=e=>{e.preventDefault();zoomTo(z*Math.exp(-Math.sign(e.deltaY)*Math.min(Math.abs(e.deltaY),150)*.004),e.clientX,e.clientY)};
const pointers=new Map();let dragged=false,origin;
map.onpointerdown=e=>{map.setPointerCapture(e.pointerId);$('results').hidden=true;pointers.set(e.pointerId,[e.clientX,e.clientY]);if(pointers.size===1){origin=[e.clientX,e.clientY];dragged=false}else dragged=true};
map.onpointermove=e=>{const prev=pointers.get(e.pointerId);if(!prev)return;
 const x=e.clientX,y=e.clientY;pointers.set(e.pointerId,[x,y]);
 if(pointers.size===2){const other=[...pointers].find(([id])=>id!==e.pointerId)[1];
   const old=Math.hypot(prev[0]-other[0],prev[1]-other[1]),now=Math.hypot(x-other[0],y-other[1]);if(old>2)zoomTo(z*now/old,(x+other[0])/2,(y+other[1])/2)}
 else{cx-=(x-prev[0])/scale();cy-=(y-prev[1])/scale();constrain();update()}
 if(Math.hypot(x-origin[0],y-origin[1])>4)dragged=true;
};
map.onpointercancel=e=>{pointers.delete(e.pointerId);dragged=true};
map.onpointerup=e=>{pointers.delete(e.pointerId);if(dragged||pointers.size)return;
 const x=e.clientX,y=e.clientY;
 if(z>=6){const hit=visible.map(([a,sx,sy])=>[a,Math.hypot(sx-x,sy-y)]).filter(v=>v[1]<12).sort((a,b)=>a[1]-b[1])[0];if(hit){select(hit[0],false);return}}
 const [wx,wy]=world(x,y);ctx.save();ctx.setTransform(1,0,0,1,0,0);
 const hit=[...neighborhoods.values()].find(a=>wx>=a.bounds[0]&&wx<=a.bounds[2]&&wy>=a.bounds[1]&&wy<=a.bounds[3]&&ctx.isPointInPath(a.path,wx,wy,'evenodd'));ctx.restore();
 if(hit)select(hit);else hideCard();
};
texture.onload=update;texture.src='data/winter.webp';window.addEventListener('resize',resize);resize();
