// Isometric chip, with independently floating glass layers and travelling signals.
(() => {
  const stage = document.querySelector('#stage');
  let seed=366;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const series=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const contour='M-215 -15 -28 -116 Q0 -131 28 -116 L215 -15 Q243 0 215 15 L28 116 Q0 131 -28 116 L-215 15 Q-243 0 -215 -15 Z';
  const tracks = series(2,side=>`<g transform="scale(${side?-1:1} 1)">${series(19,i=>{
    const x = 21 + i*10.6, y=124-x*.54, l=50+rand()*220;
    const d='M'+x+' '+y+'l'+l+' '+l*.54+'h'+(20+rand()*60)+'l190 103';
    return `<path d="${d}" stroke="#238f9d" opacity="${.1+rand()*.37}"/>`+
    (i%3===0?`<path d="${d}" stroke="#6bffe7" stroke-width="1.5" stroke-dasharray="22 740"><animate attributeName="stroke-dashoffset" values="730;0" dur="${4+rand()*4}s" begin="-${rand()*7}s" repeatCount="indefinite"/></path>`:'')+
    `<circle cx="${x+l}" cy="${y+l*.54}" r="${1+rand()*2}" fill="#4ddfdb" opacity=".65"/>`
  })}</g>`);
  const plates=[
    ['#161f42','#5664ff','#262865','#8095ff'],
    ['#092747','#098edf','#043f76','#4bcffa'],
    ['#07434e','#1ae3c4','#058b9d','#79ffdc']
  ];
  function slab(n) {
    const [base,edge,side,line]=plates[n];
    return `<defs>
      <linearGradient id="face${n}" x1=".23" y1="0" x2=".7" y2="1">
        <stop stop-color="${edge}" stop-opacity=".66"/><stop offset=".23" stop-color="${base}"/>
        <stop offset=".59" stop-color="${base}"/><stop offset="1" stop-color="${edge}" stop-opacity=".53"/>
      </linearGradient>
      <linearGradient id="wall${n}">
       <stop stop-color="${edge}"/><stop offset=".016" stop-color="${line}"/><stop offset=".045" stop-color="${side}"/><stop offset=".24" stop-color="${base}"/><stop offset=".445" stop-color="${edge}"/><stop offset=".498" stop-color="${line}"/><stop offset=".546" stop-color="${side}"/><stop offset=".74" stop-color="${base}"/><stop offset=".947" stop-color="${side}"/><stop offset=".997" stop-color="${line}"/>
      </linearGradient></defs>
      <use href="#plate" y="23" stroke="${edge}" fill="${edge}" filter="url(#aura)" opacity=".84"/>
      <path d="M-229 0V22Q-229 29 -215 37L-28 138Q0 153 28 138L215 37Q229 29 229 22V0Z" fill="url(#wall${n})" stroke="${line}" stroke-width="1.5"/>
      <path d="M-229 14Q-229 21 -215 29L-28 130Q0 145 28 130L215 29Q229 21 229 14" stroke="${line}" fill="none" opacity=".56"/>
      ${series(2,k=>`<g transform="scale(${k?-1:1} 1)">${series(48,i=>{
        const x=36+i*3.6, y=127-.54*x+5;
        return `<path d="M${x} ${y}v${i%8?7:10}" stroke="${line}" opacity="${i%8?.34:.85}"/>`;
      })}</g>`)}
      <use href="#plate" fill="url(#face${n})" stroke="${line}" stroke-width="2.2"/>
      <use href="#plate" fill="url(#mesh)" stroke="${line}" stroke-width="1" opacity=".55" transform="scale(.94)"/>
      <use href="#plate" fill="none" stroke="white" stroke-dasharray="74 940" stroke-width="2.5">
        <animate attributeName="stroke-dashoffset" from="1014" to="0" begin="-${n*2}s" dur="6s" repeatCount="indefinite"/>
      </use>
      ${n===2?`<use href="#plate" transform="scale(.86)" stroke="#4affe3" opacity=".35" fill="none" stroke-dasharray="4 5"/>
      <g transform="matrix(.99 .53 -.95 .56 0 2)" id="glyph">
      <path id="terminal" d="M-68 -47 -17 0 -68 47M5 47H72" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <use href="#terminal" stroke="#19ffd2" stroke-width="32" filter="url(#aura)"/>
      <use href="#terminal" stroke="#00b898" stroke-width="22" y="6"/>
      <use href="#terminal" stroke="#e3fff9" stroke-width="22"/>
      </g>`:`<use href="#plate" fill="#030f26" stroke="${line}" opacity=".82" transform="scale(.8)"/>
      <use href="#plate" fill="none" stroke="${edge}" stroke-width="3" transform="scale(.66)"/>`}
    `;
  }
  const labels=[['AGENTS',702,105,583,145],['TERMINALS',158,224,321,301],['SERVERS',760,408,658,440]];
  stage.innerHTML=`<svg viewBox="0 0 1000 660" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="wash"><stop stop-color="#12646d" stop-opacity=".58"/><stop offset="1" stop-color="#073747" stop-opacity="0"/></radialGradient>
      <radialGradient id="mask"><stop offset=".28" stop-color="white"/><stop offset="1"/></radialGradient>
      <mask id="fade"><ellipse cx="500" cy="375" rx="500" ry="320" fill="url(#mask)"/></mask>
      <pattern id="mesh" width="28" height="15" patternUnits="userSpaceOnUse"><path d="M0 0 28 15M28 0 0 15" stroke="#7affed" stroke-width=".55" opacity=".32"/></pattern>
      <pattern id="grid" width="104" height="56" patternUnits="userSpaceOnUse"><path d="M0 0 104 56M104 0 0 56" stroke="#48bbc8" stroke-width=".8" opacity=".26"/><circle cx="52" cy="28" r="1.25" fill="#8efdeb" opacity=".7"/></pattern>
      <filter id="aura" color-interpolation-filters="sRGB" x="-55%" width="210%" y="-60%" height="220%"><feGaussianBlur stdDeviation="13"/></filter>
      <path id="plate" d="${contour}"/>
    </defs>
    <ellipse cx="500" cy="343" rx="430" ry="320" fill="url(#wash)"/>
    <g mask="url(#fade)">
      <rect width="1000" height="660" fill="url(#grid)"/>
      <g transform="translate(500 430)" fill="none">${tracks}<g transform="scale(1 -1)">${tracks}</g></g>
    </g>
    ${series(100,i=>{
       const x=115+rand()*780,y=62+rand()*485;
       return `<circle cx="${x}" cy="${y}" r="${.5+rand()*1.4}" fill="#68f5ea" opacity="${.1+rand()*.55}">${i%3?'':`<animate attributeName="cy" values="${y};${y-42};${y}" dur="${rand()*6+4}s" repeatCount="indefinite"/>`}</circle>`;
    })}
    <g transform="translate(500 432)">
      <use href="#plate" transform="scale(1.23)" fill="#040c1c" stroke="#345d84" stroke-width="1"/>
      <use href="#plate" transform="scale(1.13)" fill="url(#mesh)" stroke="#4c72bd" stroke-width="3" stroke-dasharray="1 6"/>
      <use href="#plate" transform="scale(1.03)" fill="#081533" stroke="#5291fe" stroke-width="1"/>
    </g>
    <g id="layers">
    ${plates.map((_,i)=>`<g transform="translate(500 ${388-i*89})"><g>
      <animateTransform attributeName="transform" type="translate" values="0 6;0 -${7+i*4};0 6" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="5.2s" begin="-${i*.4}s" repeatCount="indefinite"/>
      ${slab(i)}
    </g></g>`).join('')}
    </g>
    ${labels.map(([name,x,y,tx,ty],i)=>`<g>
      <path d="M${tx} ${ty}l${i===1?-42:42} ${y-ty}H${x}" stroke="#8fcacb" opacity=".72" fill="none"/>
      <circle cx="${tx}" cy="${ty}" r="4" fill="#cbfff5"/><circle cx="${tx}" cy="${ty}" r="8" stroke="#81f7e9" fill="none" opacity=".52"/>
      <text x="${x}" y="${y-10}" fill="#b1d3da" font-family="Plex,monospace" font-size="15" letter-spacing="2" class="pin">${name}</text>
    </g>`).join('')}
  </svg>`;
})();
