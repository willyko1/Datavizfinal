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

function coffeeDrawing(top) {
 const depth = top * .84;
 return `<defs><pattern id="counter" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#f4d9b7"/><path d="M0 0h12v12H0zm12 12h12v12H12z" fill="#e9ac8b"/></pattern>
 <clipPath id="glass"><rect x="112" y="42" width="94" height="84" rx="4"/></clipPath></defs>
 <rect width="320" height="172" fill="#a8c9bc"/><path d="M0 20h320M0 61h320M0 102h320M63 20v41m77-41v41m77-41v41m63-41v41M24 61v41m77-41v41m77-41v41m77-41v41" stroke="#c5d7c2" stroke-width="2"/>
 <rect y="114" width="320" height="58" fill="url(#counter)"/><ellipse cx="160" cy="139" rx="77" ry="9" fill="#b48270"/><ellipse cx="160" cy="134" rx="76" ry="8" fill="#e7e7cc" stroke="#395951" stroke-width="2"/>
 <path d="M211 52q41-7 32 23-4 18-32 21v-9q22-4 23-20 1-9-23-6z" fill="#dcebe0" stroke="#395951" stroke-width="2"/>
 <rect x="106" y="36" width="106" height="96" rx="10" fill="#e1ecdc" stroke="#395951" stroke-width="3"/>
 <g clip-path="url(#glass)"><g class="coffee-fill" style="--depth:${depth}px"><rect x="112" y="${126-depth}" width="94" height="86" fill="#74452e"/><path d="M112 ${126-depth}h94" stroke="#f0bd79" stroke-width="4"/></g></g>
 <g fill="none" stroke="#e1a476" stroke-width="3" stroke-linecap="round" class="coffee-pour"><path d="M159 -6q4 21 0 49v78"/></g>
 <path d="M108 39h102m-93 8v67" stroke="white" opacity=".72" stroke-width="3"/>
 ${[0,1,2,3,4].map(i=>`<path d="M197 ${42+i*21}h8" stroke="#52726b" stroke-width="1.5"/>`).join('')}`;
}

function subwayDrawing(top) {
 const distance = top * 2.4;
 return `<defs><pattern id="tile" width="30" height="18" patternUnits="userSpaceOnUse"><rect width="30" height="18" fill="#f0e5d2"/><path d="M0 0h30M15 0v9M0 9h30M1 9v9" stroke="#cdbfae"/></pattern></defs>
 <rect width="320" height="172" fill="url(#tile)"/><path d="M0 18h320m-320 6h320" stroke="#336454" stroke-width="4"/>
 <rect x="19" y="39" width="125" height="35" rx="3" fill="#233538"/><circle cx="37" cy="56" r="11" fill="#f7bd57"/><text x="37" y="61" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="14">Q</text><text x="56" y="60" fill="#fff6dc" font-family="sans-serif" font-size="12">Canal Street</text>
 <path d="M0 118h320v54H0z" fill="#484950"/><path d="M0 118h320" stroke="#e7ad50" stroke-width="5"/>
 <path d="M40 149h240" stroke="#a6afa8" stroke-width="3"/><path class="route-trace" d="M40 149h${distance}" pathLength="1" stroke="#ffc464" stroke-width="4"/>
 ${[40,100,160,220,280].map(x=>`<circle cx="${x}" cy="149" r="3" fill="#faf0d4"/>`).join('')}
 <g transform="translate(${40+distance} 0)"><g class="winter-travel" style="--back:${-distance}px">
 <path d="M0 141l-5-7h10z" fill="#ffc464"/><rect x="-26" y="79" width="52" height="38" rx="7" fill="#a9c4c4" stroke="#344854" stroke-width="2"/><rect x="-18" y="84" width="36" height="16" rx="3" fill="#374e60"/><path d="M0 85v14m-23 7h46" stroke="#e7eada" stroke-width="2"/>
 <circle cx="-16" cy="111" r="3" fill="#ffdf8a"/><circle cx="16" cy="111" r="3" fill="#ffdf8a"/></g></g>`;
}

function rinkDrawing(top) {
 const distance = top * 2.3;
 return `${winterSky()}<path d="M0 82q150-18 320 0v90H0z" fill="#e0ebeb"/><path d="M0 86q160-19 320 0" stroke="#b36257" stroke-width="5" fill="none"/>
 <rect x="45" y="98" width="230" height="44" rx="2" fill="#9eb6c3"/>
 ${Array.from({length:25},(_,i)=>`<path d="M${46+((i*43)%215)} ${103+((i*7)%33)}l9 -3" stroke="#dae2dd" stroke-linecap="round"/>`).join('')}
 <rect class="rink-pass" x="45" y="98" width="${distance}" height="44" fill="#d0f2f0"/><path d="M45 149h230" stroke="#718894"/>
 <g transform="translate(${45+distance} 0)"><g class="winter-travel" style="--back:${-distance}px">
 <ellipse cy="122" rx="23" ry="4" fill="#7c98a5"/><path d="M-24 111h8v7h-8z" fill="#5e777d"/>
 <rect x="-19" y="96" width="38" height="20" rx="4" fill="#e78d5d" stroke="#493f49" stroke-width="2"/>
 <path d="M-7 96V84H6l6 12Z" fill="#8ebcc7" stroke="#493f49" stroke-width="2"/><path d="M-10 83H8" stroke="#fff2cf" stroke-width="4"/>
 <path d="M-16 103h15" stroke="#ffe7b6" stroke-width="3"/><circle cx="-11" cy="116" r="5" fill="#424759"/><circle cx="11" cy="116" r="5" fill="#424759"/>
 <path d="M0 148l-4 7h8z" fill="#ac5c42"/></g></g>`;
}

const winterScenes = [
 {name:'Snow tower', drawing:towerDrawing, caption:n=>`${n}% of the tower above snow · ${100-n}% buried`},
 {name:'Night windows', drawing:windowDrawing, caption:n=>`${n} of 100 windows lit · one per percentage point`},
 {name:'Diner coffee', drawing:coffeeDrawing, caption:n=>`The coffee reaches ${n}% of the glass.`},
 {name:'Subway ride', drawing:subwayDrawing, caption:n=>`The Q train rolls ${n}% of the way down the line.`},
 {name:'Ice rink', drawing:rinkDrawing, caption:n=>`The resurfacer smooths ${n}% of the ice strip.`}
];
let winterScene = winterScenes[0];

function winterFigure(top) {
 const figure=element('figure','','winter-figure');
 const picture=element('div','','winter-picture');
 const caption=element('figcaption','');
 const controls=element('div','','winter-controls');
 controls.setAttribute('role','group');
 controls.setAttribute('aria-label','Rank illustration');
 function draw() {
  picture.innerHTML=`<svg viewBox="0 0 320 172" aria-hidden="true">${winterScene.drawing(top)}</svg>`;
  caption.textContent=winterScene.caption(top);
  for(const button of controls.children) button.setAttribute('aria-pressed',String(button.textContent===winterScene.name));
 }
 for(const scene of winterScenes){
  const button=element('button',scene.name);
  button.onclick=()=>{winterScene=scene;draw()};
  controls.append(button);
 }
 draw();figure.append(picture,caption,controls);return figure;
}
