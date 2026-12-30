const $ = s => document.querySelector(s);
const ink='#191916', paper='#f5f3ec', red='#f03915';
const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const bolts=many(4,i=>`<g transform="translate(${i%2?378:12} ${i<2?11:245})"><circle r="5" fill="${paper}" stroke="${ink}"/><path d="M-3 1L3-1" stroke="${ink}" stroke-width="1.5"/></g>`);
const caseGraphic=(kind,y,top,face,content)=>`
 <g class="pane ${kind}"><g style="--delay:-${y/81}s"><g transform="translate(315 ${y})">
   <path d="M-222.72 110.08l339.3 167.7 222.72-110.08v16L116.58 293.78l-339.3-167.7Z" fill="${face}" stroke="${ink}" stroke-width="2"/>
   <path d="M116.58 277.78l222.72-110.08v16L116.58 293.78Z" fill="url(#hatch)" stroke="${ink}" stroke-width="1.5"/>
   <g transform="matrix(1 .494 0 1 -217 118)">
   ${many(12,i=>`<rect x="${i*6+9}" y="0" width="3" height="7" fill="${ink}"/>`)}
   ${many(3,i=>`<rect x="${i*28+222}" width="22" height="7" rx="1" fill="${ink}"/>`)}
   <circle cx="310" cy="4" r="3.5" stroke="${ink}" class="pulse" fill="${red}"/></g>
   <g transform="matrix(.87 .43 -.87 .43 0 0)">
     <rect width="390" height="256" fill="${top}" stroke="${ink}" stroke-width="2.3" vector-effect="non-scaling-stroke"/>
     ${content}${bolts}
   </g>
 </g></g></g>`;

const channels=many(14,i=>{
  const x=80+i*17;
  const d=`M${x} 123v${i*4+16}L${x+38} ${177+i*4}v${62-i*4}`;
  return `<path d="${d}" fill="none" stroke="${ink}" stroke-width="2"/><path d="${d}" fill="none" stroke="${red}" stroke-width="4" class="stream" style="animation-delay:-${i*.19}s"/><circle cx="${x+38}" cy="239" r="4" fill="${ink}"/>`;
});
const server=`<rect x="20" y="18" width="350" height="221" fill="url(#dot)"/>${channels}
${many(3,i=>`<g transform="translate(${25+i*119} 65)"><rect width="102" height="84" fill="${ink}"/><rect x="10" y="9" width="82" height="66" fill="${paper}"/>${many(7,j=>`<path d="M20 ${18+j*8}h62" stroke="${ink}" stroke-width="3"/>`)}</g>`)}
<path d="M10 163h40l32 32v42M10 171h35l29 29v37M10 179h29l28 27v31M10 187h24l25 25v25" fill="none" stroke="${ink}" stroke-width="3"/>
<rect x="15" y="212" width="34" height="16" fill="${ink}"/><rect x="23" y="216" width="18" height="8" fill="${red}" class="pulse"/>`;
const agents=`<rect x="22" y="19" width="346" height="215" stroke="${ink}" fill="none" stroke-width="2"/>
<rect x="23" y="20" width="344" height="155" fill="url(#hatch)"/>
<path d="M30 182h329M30 225h329" stroke="${ink}" stroke-dasharray="3 4"/>
${many(4,i=>`<g transform="translate(${70+i*84} 152)">
 <circle r="36" fill="${paper}" stroke="${ink}" stroke-width="2"/>
 <g class="turn">${many(12,j=>`<rect x="-3" y="-28" width="6" height="25" transform="rotate(${j*30})"/>`)}</g>
 <path d="M-21 53H21" stroke="${paper}" stroke-width="12"/><circle cx="-27" cy="53" r="3.5" class="pulse" style="animation-delay:-${i*.3}s"/>
</g>`)}
<text x="28" y="251" font-family="Consolas" font-size="13" letter-spacing="1.5" font-weight="700">AGENTDECK  /  PROCESS SUPERVISOR</text>`;
const consoleFace=`<rect x="13" y="13" width="364" height="230" stroke="${ink}" stroke-width="3" fill="${ink}"/>
<rect x="15" y="15" width="360" height="30" fill="${paper}"/>
<text x="29" y="35" font-size="17" font-family="Consolas,monospace" font-weight="700">▣  AgentDeck</text>
<path d="M306 36h13M332 24h12v12h-12ZM355 24l12 12m0-12-12 12" fill="none" stroke="${ink}" stroke-width="2"/>
<rect x="26" y="56" width="81" height="176" stroke="#a19f97" fill="none"/>
<rect x="32" y="65" width="68" height="19" fill="${red}"/>
${[0,1,2,3].map((i)=>`<circle cx="41" cy="${74+i*24}" r="4" fill="${i===0?ink:paper}"/><rect x="51" y="${72+i*24}" height="4" width="${[40,29,42,22][i]}" fill="${i===0?ink:paper}"/>`).join('')}
<path d="M36 208h18m-9-9v18M63 206h28" stroke="${paper}" stroke-width="3"/>
<path d="M136 82l45 41-45 41M200 163h55" fill="none" stroke="${paper}" stroke-width="16"/>
<rect x="267" y="154" width="15" height="18" fill="${red}" class="pulse"/>
<g fill="${paper}">${many(16,j=>`<rect x="${306+j*3.4}" y="66" width="1.7" height="${j%3?12:21}"/>`)}</g>
<g font-family="Consolas,monospace" font-weight="bold" font-size="17"><text x="128" y="204" fill="${paper}">$ agentdeck start web</text><text x="128" y="225" fill="#ff6747">3 panes running</text></g>
${many(13,i=>`<rect x="${296+5*i}" y="218" width="3" height="12" fill="${paper}" class="meter" style="animation-delay:-${i*.17}s"/>`)}`;

const label=(num,word,x,y,tx,ty,left)=>`<g transform="translate(${x} ${y})">
 <path d="M0 0V-18L${tx-x+(left?18:-18)} ${ty-y+(left?32:12)}${left?'v-8':'h18'}" stroke="${ink}" stroke-width="1.3" fill="none"/>
 <circle r="5" fill="${red}" stroke="${paper}" stroke-width="2"/>
 <g transform="translate(${tx-x} ${ty-y})"><rect width="34" height="24" fill="${ink}"/><text x="17" y="17" font-size="15" fill="${paper}" text-anchor="middle" font-weight="700">${num}</text><text x="42" y="18" font-size="16" letter-spacing=".5" font-weight="bold">${word}</text></g></g>`;
$('#machine').innerHTML=`<svg viewBox="0 0 740 640" aria-hidden="true" font-family="Consolas,monospace" fill="${ink}">
<defs>
 <pattern id="dot" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#87867e" opacity=".54"/></pattern>
 <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M-1 1L1-1M0 5L5 0M4 6L6 4" stroke="${ink}" stroke-width="1.3"/></pattern>
 <pattern id="redline" width="3" height="5" patternUnits="userSpaceOnUse"><rect width="3" height="2" fill="${red}"/></pattern>
</defs>
<rect x="15" y="14" width="710" height="605" fill="url(#dot)"/>
<circle cx="385" cy="314" r="274" fill="url(#redline)" opacity=".58"/>
<g stroke="#97958a" stroke-width="1.5" stroke-dasharray="8 6" fill="none"><path d="M315 38V350M92 130V451M654 166V489M432 290V606M31 440L373 609M367 615L715 443"/><circle cx="385" cy="314" r="290" stroke-width=".8" class="turn"/></g>
${[23,714].map(x=>[24,610].map(y=>`<path transform="translate(${x} ${y})" d="M-8 0H8M0 -8V8" stroke="${ink}"/>`).join('')).join('')}
<path class="pane base" d="M75 465l340 168 223-110-340-168Z" fill="url(#hatch)" opacity=".4"/>
${caseGraphic('base',307,paper,paper,server)}
${caseGraphic('mid',179,red,red,agents)}
${caseGraphic('front',51,paper,paper,consoleFace)}
<g class="joins">${label('01','TERMINALS',476,144,550,44,false)}
${label('02','AGENTS',166,292,16,221,true)}
${label('03','SERVERS',176,419,16,344,true)}</g>
<text x="24" y="592" font-size="14" letter-spacing="1">FIG. 01 — AD</text>
</svg>`;

$('#fold').onclick=()=>{
 const folded=$('#machine').classList.toggle('folded');
 $('#fold').setAttribute('aria-pressed',String(folded));
 $('#fold span').textContent=folded?'Separate':'Assemble';
};
function pause(state){
 $('#machine').classList.toggle('paused',state);
 $('#pause path').setAttribute('d',state?'M6 3V17L16 10Z':'M6 3V17M14 3V17');
 $('#pause').title=state?'Play animation':'Pause animation';
 $('#pause').setAttribute('aria-label',$('#pause').title);
}
$('#pause').onclick=()=>pause(!$('#machine').classList.contains('paused'));
pause(matchMedia('(prefers-reduced-motion: reduce)').matches);
const slides=[
 ['1-overview','Start the whole project at once. Give each pane a job and let the server come online before the tests begin.'],
 ['2-console','Keep a shell beside Claude Code and Codex. Search their output, open a file or send the same command to several panes.'],
 ['3-themes','Change the colors, type and spacing across your workspace. Save a theme to a file and see edits as you make them.'],
 ['4-editor','Set working folders, environment variables and startup rules in the editor. Your settings live in a TOML file.']
];
document.querySelectorAll('#views button').forEach((btn,i)=>{
 btn.onclick=()=>{
   $('#views [aria-pressed=true]').setAttribute('aria-pressed','false');
   btn.setAttribute('aria-pressed','true');
   $('.screen img').src='../assets/'+slides[i][0]+'.png';
   $('.screen img').alt='AgentDeck '+btn.textContent;
   $('#explain').textContent=slides[i][1];
 };
});
$('#explain').textContent=slides[0][1];
$('.screen').onclick=()=>{
 $('dialog img').src=$('.screen img').src;
 $('dialog img').alt=$('.screen img').alt;
 $('dialog').showModal();
};
$('dialog').onclick=()=>$('dialog').close();
