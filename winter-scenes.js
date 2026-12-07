// Both scenes encode the rounded rank already printed on the result card.
let winterScene = 'Snow tower';

function winterSky() {
 const rooftops = [38,56,43,68,56,32,53,73,49,61,46,70,39,59,34,48];
 return `<defs>
  <linearGradient id="winter-sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#233353"/><stop offset="1" stop-color="#bd99a6"/></linearGradient>
  <pattern id="office" width="8" height="9" patternUnits="userSpaceOnUse"><rect width="8" height="9" fill="#8195a4"/><rect x="2" y="2" width="3" height="4" fill="#ffe1a3"/></pattern>
 </defs><rect width="320" height="172" fill="url(#winter-sky)"/>
 <circle cx="49" cy="39" r="19" fill="#ffdcaa"/><circle cx="43" cy="34" r="3" fill="#efd09e"/>
 ${Array.from({length:28},(_,i)=>`<circle cx="${(i*73+13)%320}" cy="${(i*43+8)%95}" r="${i%3===0?1.4:.8}" fill="#fff3dd"/>`).join('')}
 ${rooftops.map((h,i)=>`<path d="M${i*21-4} 172v-${h}h16v-4h5v${h+4}" fill="#505875"/>`).join('')}`;
}

function towerDrawing(top) {
 const line = 10 + top * 1.5;
 const flakes = Array.from({length:48},(_,i)=>
  `<circle class="winter-flake" cx="${(i*79)%320}" cy="-6" r="${1+(i%3)*.5}" style="--delay:${(i%16)*.064}s;--fall:${.55+(i%6)*.09}s"/>`).join('');
 return `${winterSky()}
 <g stroke="#32425a" stroke-width="1.6" stroke-linejoin="round">
  <path d="M138 160v-58h7V82h7V61l9-14 7-14 4-23 4 23 7 14 9 14v21h7v20h7v58Z" fill="#c4d4da"/>
  <path d="M145 160v-58h54v58" fill="url(#office)"/>
  ${[0,1,2].map(i=>`<path d="M${146+i*6} ${99-i*17} Q172 ${44-i*9} ${198-i*6} ${99-i*17} Q172 ${71-i*13} ${146+i*6} ${99-i*17}Z" fill="#f0d4aa"/>`).join('')}
  <path d="M153 103l-15-7 3 9 12 3m38-5 15-7-3 9-12 3" fill="#e9e6d5"/>
 </g>
 <g fill="white">${flakes}</g>
 <g class="winter-drift" style="--rise:${160-line}px">
  <path d="M-2 ${line+3} Q25 ${line-7} 52 ${line+1} T110 ${line+1} Q141 ${line-4} 172 ${line} T240 ${line} Q276 ${line-7} 322 ${line+2} V342H-2Z" fill="#e3eef0" stroke="#f9fbf6" stroke-width="3"/>
  <path d="M8 ${line+14}q22 -6 43 -1m160 11q20 -5 34 -2m29 -14 24 2" fill="none" stroke="#b8cfd9" stroke-width="2"/>
 </g>
 <path d="M217 10h7m-3.5 0v150m-3.5 0h7" fill="none" stroke="#737e91"/>
 <g class="winter-marker"><path d="M214 ${line}h18" stroke="#d96044" stroke-width="2"/><circle cx="221" cy="${line}" r="3" fill="#d96044"/></g>`;
}

function windowDrawing(top) {
 const windows = Array.from({length:100},(_,i)=>{
  const x=76+(i%10)*17, y=40+Math.floor(i/10)*12;
  return `<g transform="translate(${x} ${y})"><rect width="10" height="8" rx="1" fill="#34435b"/>${i<top?`<rect class="winter-light" width="10" height="8" rx="1" fill="#ffd890" style="--delay:${i/top*1.35}s"/>`:''}<path d="M5 0v8" stroke="#473e50" stroke-width=".8"/></g>`;
 }).join('');
 return `${winterSky()}<path d="M100 27V12l12-7 12 7v15" fill="#976d62" stroke="#384155" stroke-width="2"/><path d="M99 12h26" stroke="#f5ebe1" stroke-width="3"/>
 <path d="M66 172V29h183v143" fill="#aa766e" stroke="#3e4358" stroke-width="3"/>
 <path d="M62 30h191" stroke="#fbebe1" stroke-width="5"/>
 ${[1,3,5,7,9].map(i=>`<path d="M67 ${38+i*12}h181" stroke="#97665f"/>`).join('')}${windows}
 <path d="M0 166q36-5 65 0t69 0 71 1 66-2 50 0v12H0Z" fill="#dfebea"/>`;
}

function winterFigure(top) {
 const figure=element('figure','','winter-figure');
 const picture=element('div','','winter-picture');
 const caption=element('figcaption','');
 const controls=element('div','','winter-controls');
 controls.setAttribute('role','group');
 controls.setAttribute('aria-label','Rank illustration');
 function draw() {
  const tower=winterScene==='Snow tower';
  picture.innerHTML=`<svg viewBox="0 0 320 172" aria-hidden="true">${tower?towerDrawing(top):windowDrawing(top)}</svg>`;
  caption.textContent=tower?`${top}% of the tower above snow · ${100-top}% buried`:`${top} of 100 windows lit · one per percentage point`;
  for(const button of controls.children) button.setAttribute('aria-pressed',String(button.textContent===winterScene));
 }
 for(const name of ['Snow tower','Night windows']){
  const button=element('button',name);
  button.onclick=()=>{winterScene=name;draw()};
  controls.append(button);
 }
 draw();figure.append(picture,caption,controls);return figure;
}
