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
 return `<rect width="320" height="172" fill="#233353"/><g transform="translate(0 18) scale(1 .9)">${winterSky()}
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
 <g transform="translate(137 ${line-1})"><g class="winter-drift" style="--rise:${160-line}px">
 <ellipse cy="1" rx="8" ry="1.6" fill="#9bb7c4"/><path d="m-3-5-1 5h-3m9-5 2 5h3" stroke="#384456" stroke-width="2.6" fill="none"/>
 <path d="M-4-14q5-3 8 1l4 9H-7z" fill="#e88a50" stroke="#674c4c"/><path d="m-3-13-5 5m12-5 6-4" stroke="#a8563e" stroke-width="3" stroke-linecap="round"/>
 <circle cy="-17" r="4.4" fill="#dcae8e"/><path d="M-5-17q0-9 8-5l2 5z" fill="#425677"/><circle cx="1" cy="-24" r="1.7" fill="#ffc783"/><path d="m-4-13 7 1 5 3" fill="none" stroke="#c74642" stroke-width="2.4"/></g></g>
 <g class="winter-marker"><path d="M214 ${line}h18" stroke="#d96044" stroke-width="2"/><circle cx="221" cy="${line}" r="3" fill="#d96044"/></g></g>`;
}

function frostDrawing(n) {
 const clear = 130 * (100-n)/100;
 return `<defs><clipPath id="pane"><rect x="31" y="16" width="258" height="130"/></clipPath>
 <pattern id="fern" width="28" height="26" patternUnits="userSpaceOnUse"><path d="m1 24 22-19m-11 9-1-8m4 5 8 1m-15 6-1-6" fill="none" stroke="#f6ffff" stroke-width="1.4"/></pattern></defs>
 <rect width="320" height="172" fill="#cba481"/><g clip-path="url(#pane)">${winterSky()}
 <rect x="126" y="24" width="163" height="122" fill="#ad7164"/>
 ${Array.from({length:8},(_,i)=>`<rect x="${139+(i%4)*38}" y="${32+Math.floor(i/4)*31}" width="16" height="21" fill="#ffd599" stroke="#6c5060" stroke-width="3"/>`).join('')}
 <path d="M130 55h64m-60-11v11m10-11v11m10-11v11m10-11v11m10-11v11m10-11v11m4 0-35 30h42" stroke="#414559" stroke-width="2" fill="none"/>
 <rect x="140" y="97" width="149" height="49" fill="#394e49"/><rect x="137" y="94" width="152" height="17" fill="#697d60"/><text x="211" y="106" fill="#fff5cb" font-size="10" text-anchor="middle" font-family="sans-serif" letter-spacing="2">CORNER DELI</text>
 <g transform="translate(0 ${clear})"><g class="heat-slide" style="--offset:${-clear}px"><rect x="31" y="16" width="258" height="130" fill="#c4e3ed"/><rect x="31" y="16" width="258" height="130" fill="url(#fern)"/></g></g>
 <path class="melt-drop" d="M84 ${12+clear}q-6 9 0 9t0-9" fill="#e4f9ff" stroke="#87b7c6"/></g>
 <path d="M30 15h260v132H30zM160 16v130" stroke="#614b48" stroke-width="7" fill="none"/><rect x="18" y="149" width="284" height="9" rx="3" fill="#f0d7b6"/>`;
}

function radiatorDrawing(n) {
 const warm=218*(100-n)/100;
 const ribs=Array.from({length:15},(_,i)=>`<rect x="${51+i*14.5}" y="55" width="15" height="76" rx="7"/><path d="M${56+i*14.5} 63v56" stroke="white" opacity=".35" stroke-linecap="round"/>`).join('');
 return `<defs><clipPath id="warm-front"><rect class="heat-spread" x="51" y="0" width="${warm}" height="140"/></clipPath></defs>
 <rect width="320" height="172" fill="#ecdbbd"/><path d="M0 126h320v46H0z" fill="#b38471"/><path d="M0 127h320" stroke="#fbebcd" stroke-width="6"/>
 <path d="M23 147v-51h32m209 2h26v50" fill="none" stroke="#655953" stroke-width="8"/><ellipse cx="32" cy="86" rx="12" ry="5" fill="#b64f45"/><path d="M32 86v10m30 29-3 13m194-13 4 13" stroke="#655953" stroke-width="5"/>
 <g fill="#87a9bd" stroke="#57717e" stroke-width="1.6">${ribs}</g><g clip-path="url(#warm-front)"><g fill="#ed9554" stroke="#99553e" stroke-width="1.6">${ribs}</g>
 <g class="radiator-steam" fill="none" stroke="#cc7546" stroke-linecap="round" stroke-width="2">${[60,86,112,138,164,190,216,242,264].map(x=>`<path d="M${x} 49q8-6 2-12t2-12"/>`).join('')}</g></g>`;
}

function snowmanDrawing(top) {
 const melt=(100-top)/100;
 return `${winterSky()}<path d="M0 123Q77 107 151 119T320 116v56H0z" fill="#dae8eb"/>
 <path d="M12 139q26-6 48-2m181-5q29-7 54-4" fill="none" stroke="#bdd1d8" stroke-width="2"/>
 <g transform="translate(160 143)">
 <ellipse class="snow-puddle" rx="${25+54*melt}" ry="${4+9*melt}" fill="#90c4d4" stroke="#71acbf" style="--from-x:${25/(25+54*melt)};--from-y:${4/(4+9*melt)}"/>
 <g class="snow-stack" style="--snow-level:${top}">
 <g class="snow-bottom"><ellipse cy="-18" rx="28" ry="18" fill="#f4faf7" stroke="#99b6c3" stroke-width="2"/></g>
 <g class="snow-middle"><g fill="none" stroke="#735448" stroke-width="3" stroke-linecap="round"><path d="m-18-16-21-14-6 1m9 3-2-10m56 19 21-14 6 1m-8 3 2-10"/></g>
 <ellipse cy="-14" rx="22" ry="18" fill="#f4faf7" stroke="#99b6c3" stroke-width="2"/>
 <circle cy="-17" r="2.4" fill="#3c4a56"/><circle cy="-7" r="2.4" fill="#3c4a56"/>
 <path d="M-15-28q15 5 30 0l1 6q-16 6-31-1zM7-24l6 15 6-2-7-15z" fill="#bd574d"/></g>
 <g class="snow-head"><ellipse cy="-12" rx="17" ry="16" fill="#f4faf7" stroke="#99b6c3" stroke-width="2"/>
 <circle cx="-5" cy="-14" r="2" fill="#3c4a56"/><circle cx="6" cy="-14" r="2" fill="#3c4a56"/><path d="m1-11 14 3-14 2z" fill="#dc874e"/></g>
 <g class="snow-hat"><path d="M-19 0q18-3 38 1l-1 4h-37zM-12-1l2-15h20l2 16" fill="#374557"/><path d="M-11-5h22" stroke="#c76a54" stroke-width="4"/></g></g></g>`;
}

function blanketDrawing(n) {
 const shift=210*(100-n)/100;
 return `<defs><clipPath id="bed-edge"><rect x="55" y="50" width="210" height="82" rx="10"/></clipPath><pattern id="quilt" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#bb655d"/><path d="m0 11 11-11 11 11-11 11z" fill="#de9980"/><path d="M11 3l8 8-8 8-8-8Z" fill="none" stroke="#f2c4a2" stroke-dasharray="2 2"/></pattern></defs>
 <rect width="320" height="172" fill="#e1c9b4"/><rect x="42" y="36" width="235" height="108" rx="12" fill="#795d56"/><rect x="52" y="46" width="216" height="89" rx="11" fill="#f9edd6"/><rect x="57" y="51" width="56" height="78" rx="12" fill="#cfdbcd"/>
 <path d="M99 77q22-9 53 2l41 2v29h-54q-21 7-41-5z" fill="#738c97"/><path d="m185 88 43-2m-44 16 44 4" stroke="#596c85" stroke-width="12" stroke-linecap="round"/>
 <ellipse cx="87" cy="90" rx="18" ry="22" fill="#b78066"/><path d="M69 96q-8-34 15-32 18-2 21 16-23-8-36 16" fill="#4a3b41"/><path d="m83 88 3 1m9-1 3 1" stroke="#42363c" stroke-linecap="round" stroke-width="2"/>
 <g clip-path="url(#bed-edge)"><g transform="translate(${shift} 0)"><g class="quilt-slide" style="--offset:${-shift}px"><rect x="55" y="50" width="210" height="82" fill="url(#quilt)"/><rect x="55" y="50" width="7" height="82" fill="#efcba5"/></g></g></g>
 <path d="M28 76h-13l3-15h8z" fill="#f8cf8b"/><path d="M22 77v10m-6 0h12" stroke="#735853" stroke-width="3"/>`;
}

function thermostatDrawing(n) {
 const angle=80-1.6*n;
 return `<rect width="320" height="172" fill="#bbbbaa"/><rect x="52" y="18" width="217" height="140" rx="19" fill="#8c8f84"/><rect x="49" y="14" width="217" height="140" rx="19" fill="#f3e5c9" stroke="#6b7169" stroke-width="2"/>
 <path d="M98 99a62 62 0 0 1 124 0" fill="none" stroke="#95b8c9" stroke-width="12"/><path d="M160 37a62 62 0 0 1 62 62" fill="none" stroke="#df9869" stroke-width="12"/>
 ${[-80,-60,-40,-20,0,20,40,60,80].map(a=>`<path d="M160 39v6" transform="rotate(${a} 160 99)" stroke="#6e736d" stroke-width="2"/>`).join('')}
 <g transform="rotate(${angle} 160 99)"><path class="dial-swing" style="--start:${-80-angle}deg" d="m157 99 3-54 3 54z" fill="#48444a"/></g><circle cx="160" cy="99" r="7" fill="#595353"/>
 <text x="160" y="120" font-family="sans-serif" font-weight="bold" font-size="11" text-anchor="middle" fill="#3e4849">COMPLAINT RANK · TOP ${n}%</text>
 <g transform="rotate(-4 160 139)"><path d="m104 131 116-1-3 17-114 1z" fill="#efce82"/><text x="160" y="143" text-anchor="middle" font-family="monospace" font-size="11" fill="#473b39">DO NOT TOUCH</text></g>`;
}

const winterScenes = [
 {name:'Snow tower', drawing:towerDrawing, caption:n=>`${n}% of the tower above snow · ${100-n}% buried`},
 {name:'Frosted window', drawing:frostDrawing, caption:n=>`${n}% of the pane stays frosted.`},
 {name:'Radiator', drawing:radiatorDrawing, caption:n=>`${100-n}% warmed up · ${n}% still cold`},
 {name:'Snowman', drawing:snowmanDrawing, caption:n=>`${n}% intact, ${100-n}% melted.`},
 {name:'Blanket pull', drawing:blanketDrawing, caption:n=>`The quilt covers ${n}% of the bed.`},
 {name:'Thermostat', drawing:thermostatDrawing, caption:n=>`The dial lands on top ${n}% for fewest reports.`}
];
function winterFigure(scene,top) {
 const figure=element('figure','','winter-figure');
 figure.setAttribute('role','img');
 figure.setAttribute('aria-label',scene.name+'. '+scene.caption(top));
 figure.innerHTML=`<svg viewBox="0 0 320 172" aria-hidden="true">${scene.drawing(top)}</svg>`;
 return figure;
}
