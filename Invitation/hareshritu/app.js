'use strict';
const cfg=window.INVITATION,$=s=>document.querySelector(s),audio=$('#wedding-audio'),music=$('#music-toggle');
let pending=false,toastTimeout;
function toast(message){const el=$('#toast');el.textContent=message;el.hidden=false;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.hidden=true,3500)}
function syncMusic(){const on=!audio.paused&&!audio.ended;music.setAttribute('aria-pressed',String(on));music.setAttribute('aria-label',on?'संगीत थांबवा':'संगीत सुरू करा');$('#music-label').textContent=on?'थांबवा':'संगीत'}
if(cfg.music){audio.src=cfg.music;audio.volume=.68;['play','pause','ended','error'].forEach(e=>audio.addEventListener(e,syncMusic));}else music.hidden=true;
async function playMusic(){if(!cfg.music||pending||!audio.paused)return;pending=true;try{await audio.play()}catch(e){toast('संगीत सुरू झाले नाही. कृपया संगीत बटण पुन्हा दाबा.')}finally{pending=false;syncMusic()}}
music.addEventListener('click',()=>{if(!audio.paused)audio.pause();else playMusic()});
$('#open-invitation').addEventListener('click',()=>{$('#family').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
const wedding=Date.parse(cfg.weddingDate);
const devDigits='०१२३४५६७८९',dev=n=>String(n).padStart(2,'0').replace(/\d/g,d=>devDigits[Number(d)]);
function countdown(){let d=Math.max(0,Math.floor((wedding-Date.now())/1000));const parts={days:Math.floor(d/86400),hours:Math.floor(d/3600)%24,minutes:Math.floor(d/60)%60,seconds:d%60};Object.entries(parts).forEach(([k,v])=>$('#'+k).textContent=dev(v));if(d===0)$('#countdown-title').textContent='मंगल विवाह सोहळा'}
countdown();setInterval(countdown,1000);
$('#map-link').href=cfg.mapUrl;
$('#share-button').addEventListener('click',()=>{window.open('https://wa.me/?text='+encodeURIComponent(cfg.shareMessage+'\n'+cfg.publicUrl),'_blank','noopener')});
const dialog=$('#card-dialog');$('#view-card').addEventListener('click',()=>dialog.showModal());$('#close-card').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const petals=$('#petals');for(let i=0;i<18;i++){const p=document.createElement('i');p.style.cssText='--x:'+((i*37)%100)+'%;--duration:'+(8+i%6*1.3)+'s;--delay:-'+(i*.82)+'s;--size:'+(7+i%5*3)+'px';petals.append(p)}}

// Royal entrance: a user click is the trusted audio gesture. Both choices always open the card.
const intro=$('#royal-intro'),introOpen=$('#intro-open'),introSkip=$('#intro-skip');
const pagePieces=[...document.querySelectorAll('.topbar, main, .creator')];
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let introStarted=false,introFinished=false;
const finishIntro=()=>{
 if(introFinished)return;introFinished=true;
 intro.hidden=true;
 document.documentElement.classList.remove('intro-locked');
 document.documentElement.classList.add('intro-finished');
 pagePieces.forEach(n=>{n.inert=false});
 const title=$('#hero-title');title.focus({preventScroll:true});
};
function enterInvitation(withMusic){
 if(introStarted)return;introStarted=true;
 if(withMusic)playMusic();
 introOpen.disabled=true;introSkip.disabled=true;
 document.documentElement.classList.add('intro-revealing');
 if(reduceMotion.matches){finishIntro();return}
 const burst=$('#intro-burst');
 for(let i=0;i<34;i++){
   const petal=document.createElement('i');
   let angle=(i*137.508)*Math.PI/180,dist=110+(i%8)*31;
   petal.style.setProperty('--dx',Math.cos(angle)*dist+'px');
   petal.style.setProperty('--dy',Math.sin(angle)*dist+'px');
   petal.style.setProperty('--rot',(i*69%720-360)+'deg');
   petal.style.setProperty('--delay',(i%6*.038)+'s');
   petal.style.setProperty('--petal-color',['#c45566','#f0bbbc','#f5d986','#9e2f48'][i%4]);
   burst.append(petal);
 }
 intro.classList.add('opening');
 // Animation-end plus timeout fallback so reduced motion or interrupted animation cannot trap a guest.
 const fallback=setTimeout(finishIntro,2200);
 intro.addEventListener('animationend',e=>{
  if(e.target===intro&&e.animationName==='introExit'){clearTimeout(fallback);finishIntro()}
 });
}
if(intro&&introOpen&&introSkip){
 intro.hidden=false;
 document.documentElement.classList.add('intro-locked');
 pagePieces.forEach(n=>{n.inert=true});
 introOpen.addEventListener('click',()=>enterInvitation(true));
 introSkip.addEventListener('click',()=>enterInvitation(false));
 intro.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();enterInvitation(false)}
  if(event.key==='Tab'&&!introStarted){
   event.preventDefault();
   const next=document.activeElement===introOpen?introSkip:introOpen;
   next.focus();
  }
 });
 introOpen.focus({preventScroll:true});
}
const creatorPhone=String(cfg.creatorPhone||'9158455352').replace(/\D/g,'');
const creatorTel='+91'+creatorPhone;
$('#creator-call').href='tel:'+creatorTel;
$('.call-action').href='tel:'+creatorTel;
$('#creator-whatsapp').href='https://wa.me/91'+creatorPhone;
