// One resource index for all four previews. Production routes work from file:// too.
(() => {
  const site = '';
  const repo = 'https://github.com/gerardogrimaldi';
  const app = repo + '/AgentDeck', disk = repo + '/disk-deflator';
  const manual = site + '/agentdeck/manual/';
  const library = [
    ['Manuals & guides', [
      ['AgentDeck manual',manual], ['Disk Deflator manual', disk+'/blob/main/MANUAL.md'],
      ['Dólar Hoy · Guía',site+'/dolar-hoy/guia/']
    ]],
    ['Privacy & legal', [
      ['Privacy policy',site+'/privacy/'], ['Política de privacidad',site+'/privacy/#es'],
      ['Dólar Hoy · Términos / Terms of use',site+'/dolar-hoy/terminos/'], ['AgentDeck · MIT license', app+'/blob/main/LICENSE']
    ]],
    ['Projects & downloads',[
      ['AgentDeck overview',site+'/agentdeck/'],['AgentDeck · Releases',app+'/releases/latest'],
      ['AgentDeck · Linux setup',manual+'#agentdeck-on-linux'],['Disk Deflator · Releases',disk+'/releases/latest'],
      ['Dólar Hoy · Open app',site+'/DolarHoy/']
    ]],
    ['AgentDeck reference',[
      ['Spaces and panes',manual+'#spaces-and-panes'],['Agents and sessions',manual+'#setting-up-your-agents'],
      ['Git worktrees',manual+'#tasks-worktrees'],['CLI commands',manual+'#command-line'],['MCP & automation',app+'#documentation'],
      ['Settings and themes',manual+'#settings-and-looks']
    ]],
    ['Games', [['Browse all games','/games/']]],
    ['Profile', [['About Gerardo',site+'/about/'],['GitHub profile',repo]]],
    ['Game archive', ['TruckSort','MemoTiles','SwarmDash','PopWord','VoidSnack','TerraTrail','KaboomPass'].map(game=>
      [game==='KaboomPass'?'Kaboom Pass':game,site+'/'+game+'/',site+'/games/'+game.toLowerCase()+'/'])]
  ];
  const host = document.createElement('div');
  const ui = host.attachShadow({mode:'open'});
  const scheme = location.pathname.split('/').at(-2);
  const color = ({console:'#d7ff47',eclipse:'#ffbcaa',atlas:'#fa522d'})[scheme] || '#69ffdb';
  ui.innerHTML=`<style>
    *{box-sizing:border-box}
    dialog{--hot:${color};margin:auto 0 auto auto;width:min(490px,100vw);height:100dvh;max-height:100dvh;max-width:none;padding:0;border:0;border-left:1px solid #ffffff25;background:#101418;color:#eef5fa;font:15px/1.4 system-ui,sans-serif;overscroll-behavior:contain}
    dialog::backdrop{background:#02070bbd;backdrop-filter:blur(5px)}
    dialog[open]{display:flex;flex-direction:column}
    header{padding:26px 28px 20px;border-bottom:1px solid #ffffff24}h2{margin:0 0 18px;font-size:26px;letter-spacing:-1px}
    button{float:right;font:24px/1 system-ui;padding:4px 8px;color:inherit;background:transparent;border:1px solid #ffffff40;cursor:pointer;border-radius:6px}
    input{width:100%;border:1px solid #39444d;background:#080d12;color:inherit;font:inherit;padding:13px;border-radius:6px}
    main{padding:0 28px 32px;overflow:auto;scrollbar-color:#445059 transparent}
    h3{color:var(--hot);text-transform:uppercase;font:12px/1.6 Consolas,monospace;letter-spacing:1.4px;margin:24px 0 6px}
    a{color:inherit;display:flex;align-items:center;justify-content:space-between;padding:12px 0;text-decoration:none;flex:1}
    a:after{content:'↗';font-size:14px;color:#9aa7b3}a:hover,button:hover{color:var(--hot)}:focus-visible{outline:2px solid var(--hot);outline-offset:2px}
    div{display:flex;border-bottom:1px solid #ffffff16;align-items:center;gap:18px}div[hidden]{display:none}
    a+a{flex:0 0 auto;gap:8px;font-size:13px;color:#b4c0cc}p{opacity:.8}
    @media(prefers-reduced-motion:no-preference){dialog[open]{animation:enter .22s ease-out}@keyframes enter{from{transform:translateX(12%);opacity:0}}}
  </style><dialog aria-labelledby="title"><header><button aria-label="Close library">×</button>
    <h2 id="title">Site library</h2><input type="search" autocomplete="off" placeholder="Search manuals, projects and policies" aria-label="Search library" autofocus>
    </header><main></main></dialog>`;
  const panel=ui.querySelector('dialog'), search=ui.querySelector('input'), list=ui.querySelector('main');
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const render=()=>{
    const q=normalize(search.value.trim());
    list.innerHTML=library.map(([title,rows])=>{
      const found=rows.filter(([name])=>normalize(title+' '+name).includes(q));
      return !found.length?'':'<h3>'+title+'</h3>'+found.map(([name,url,guide])=>
        '<div><a href="'+url+'">'+name+'</a>'+(guide?'<a href="'+guide+'" aria-label="How to play '+name+'">How to play</a>':'')+'</div>').join('');
    }).join('')||'<p>No matches. Try “AgentDeck” or “privacy”.</p>';
    list.scrollTop=0;
  };
  document.body.append(host);
  search.addEventListener('input',render);
  panel.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();panel.close()}
  });
  ui.querySelector('button').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{if(e.clientX<panel.getBoundingClientRect().left)panel.close()});
  function open(){
    if(panel.open)return;
    search.value=''; render();panel.showModal();search.focus();
  }
  document.querySelectorAll('[data-library]').forEach(btn=>{
    btn.setAttribute('aria-haspopup','dialog');
    btn.addEventListener('click',e=>{e.preventDefault();open()});
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!document.querySelector('dialog[open]')&&!panel.open&&
      !e.target.closest('input,textarea,[contenteditable]')){e.preventDefault();open()}
  });
})();
