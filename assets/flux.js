const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const names=['Agent<span>Deck</span>','Disk <span>Deflator</span>','Dólar <span>Hoy</span>'];
const projects=[
  ['Run your terminals, coding agents and dev servers in one workspace per project.','Rust','CLI + MCP','MIT license','https://github.com/gerardogrimaldi/AgentDeck/releases/latest','/agentdeck/manual/',['AGENTS','TERMINALS','SERVERS'],'M-68 -47 -17 0 -68 47M5 47H72'],
  ['See which folders take up the most room, find large files and track changes across your drives.','Blood','CLI + MCP','Windows x64','https://github.com/gerardogrimaldi/disk-deflator/releases/latest','https://github.com/gerardogrimaldi/disk-deflator/blob/main/MANUAL.md',['VOLUMES','INDEX','FILES'],'M-14 -67A68 68 0 1 0 67 14H-14ZM13 -66A68 68 0 0 1 66 -13H13Z'],
  ['Compare Argentina’s exchange rates, follow daily changes and convert pesos to dollars.','Web app','Español','Argentina','/DolarHoy/','/dolar-hoy/guia/',['RATES','CHARTS','ARS / USD'],'M-70 -26H70L39 -57M70 26H-70L-39 57']
];
const art=q('#stage svg'), preference=matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
function motion(stop){
  paused=stop;document.body.classList.toggle('paused',stop);
  if(stop)art.pauseAnimations();else art.unpauseAnimations();
  const label=stop?'Play motion':'Pause motion';
  q('#motion').title=label;
  q('#motion').setAttribute('aria-label',label);
  q('#motion use').setAttribute('href',stop?'#play':'#pause');
}
motion(preference.matches);
preference.addEventListener('change',e=>motion(e.matches));
q('#motion').onclick=()=>motion(!paused);
function pick(buttons,n){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))}
const row=all('.rail button');
row.forEach((btn,n)=>btn.onclick=()=>{
  const [desc,language,api,platform,download,manual,labels,shape]=projects[n];
  pick(row,n);
  document.body.dataset.project=n;
  q('h1').innerHTML=names[n];
  q('#summary').textContent=desc;
  q('#stack').innerHTML=[language,api,platform].join(' <i></i> ');
  q('#download').href=download;
  q('#manual').href=manual;
  q('#download use').setAttribute('href',n===2?'#out':'#win');
  q('#download').lastChild.nodeValue=n===2?'Open Dólar Hoy':'Download for Windows';
  q('#manual').lastChild.nodeValue=n===2?'Guía':'Manual';
  q('#num').textContent='0'+(n+1)+' / 03';
  all('.pin').forEach((el,i)=>el.textContent=labels[i]);
  q('#terminal').setAttribute('d',shape);
  if(!paused)q('#layers').animate([{opacity:.28,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:450,easing:'ease-out'});
  if(q('#spot').getBoundingClientRect().top < -40)q('#spot').scrollIntoView();
});
const tour=all('.features button'), shot=q('.screen img');
tour.forEach((button,i)=>button.onclick=()=>{
  pick(tour,i);
  shot.src='/assets/'+['1-overview','2-console','3-themes','4-editor'][i]+'.png';
  shot.alt='AgentDeck · '+button.childNodes[1].textContent;
  if(!paused)shot.animate([{opacity:.4},{opacity:1}],300);
});
const dialog=q('#zoom');
q('.screen').onclick=()=>{
  q('#zoom img').src=shot.src;
  q('#zoom img').alt=shot.alt;
  dialog.showModal();
};
dialog.onclick=()=>dialog.close();
const local=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Argentina/Buenos_Aires',hour:'2-digit',minute:'2-digit'});
function clock(){q('time').textContent=local.format(new Date())}
clock();setInterval(clock,15000);
