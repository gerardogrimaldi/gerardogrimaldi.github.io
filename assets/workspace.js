(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), on=(s,f)=>$(s).addEventListener('click',f);
const icons={
user:'M5 21v-2a7 5 0 0 1 14 0v2M8 7a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
book:'M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
git:'M9 22v-3q-5 1-6-3M15 22v-3q0-2-1-2.4 6-.5 6-7 0-2.2-1.4-3.5.6-2 .1-3.6-2.2 0-4.3 1.5a10 10 0 0 0-5 0Q7 2.5 5 2.5q-.6 1.9.1 3.6Q3.7 7.4 3.7 9.6q0 6.5 6.3 7Q9 17 9 19',
external:'M5 19 19 5M7 5h12v12',
menu:'M3 4h18v16H3zM9 4v16',
world:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
pause:'M8 5v14m8-14v14', play:'M6 4v16l14-8z',stop:'M5 5h14v14H5Z',
terminal:'M3 6l6 6-6 6m9 0h9',screen:'M3 4h18v13H3zM9 21h6m-3-4v4',code:'M6 6 1 12l5 6m12-12 5 6-5 6M14 3l-4 18',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',branch:'M6 4v12m-3 3a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M18 8q0 8-10 9',
repeat:'M4 10a8 8 0 1 1 1 7M3 4v7h7',
star:'M2 12h20M12 2v20M3.3 7l17.4 10M7 3.3l10 17.4M3.3 17 20.7 7M7 20.7 17 3.3',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',shrink:'M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5',
check:'M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M7 12l3 3 7-7',
download:'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
drive:'M2 14l4-10h12l4 10v6H2zM2 14h20M6 17h4',
money:'M4 17l6-6 4 4 7-8m-6 0h6v6'
};
function glyph(i){return '<svg aria-hidden="true" fill="'+(['play','stop'].includes(i)?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(i==='pause'?3:1.7)+'" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'}
function icon(i){return '<i>'+glyph(i)+'</i>'}
all('[data-icon]').forEach(i=>i.innerHTML=glyph(i.dataset.icon));
const expand=b=>{
 const el=b.closest('.pane'),max=el.classList.toggle('maximized');
 b.innerHTML=icon(max?'shrink':'expand');
 b.setAttribute('aria-label',(max?'Restore ':'Maximize ')+el.querySelector('.bar').textContent);
};
all('.expand').forEach(b=>b.onclick=()=>expand(b));
window.addEventListener('keydown',e=>{if(e.key==='Escape'){const b=$('.maximized .expand');if(b)expand(b)}});
let running=true,runId=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('.wave').innerHTML=Array.from({length:19},(_,i)=>'<b style="animation-delay:-'+(i*7%17)/10+'s"></b>').join('');
function setState(start,animate){
 const k=++runId;
 running=start;
 $('#demo').classList.toggle('off',!start);
 $('#power').innerHTML=icon(start?'stop':'play')+(start?'Stop space':'Start space');
 $('#power').setAttribute('aria-pressed',start);
 const status=$('#state');
 status.textContent=!start?'Space stopped':animate?'Starting…':'3 running';
 all('.step').forEach(el=>{
  el.style.opacity=animate?0:1;
  if(animate)setTimeout(()=>{if(k===runId)el.style.opacity=1},Number(el.dataset.delay)*540);
 });
 if(animate)setTimeout(()=>{if(k===runId)status.textContent='3 running'},2600);
}
on('#power',()=>setState(!running,!running));
on('#replay',()=>setState(true,true));setState(true,false);
const observer=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){
  if(!paused && runId===1 && !document.body.classList.contains('paused'))setState(true,true);
  observer.disconnect();
 }
},{threshold:.25});
observer.observe($('#demo'));
})();
