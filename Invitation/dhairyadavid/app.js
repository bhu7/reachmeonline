'use strict';
const cfg=window.INVITATION,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
let toastTimer;function toast(message){const t=$('#toast');t.textContent=message;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',3600)}

const audio=$('#background-music'),musicButton=$('#music-toggle');
if(audio && musicButton){
  let userPaused=false,hasStarted=false,starting=false,playRequest=0;
  const label=$('#music-state');
  function musicState(){
    const active=!audio.paused && !audio.ended;
    musicButton.setAttribute('aria-pressed',String(active));
    musicButton.setAttribute('aria-label',active?'संगीत थांबवा':'संगीत सुरू करा');
    label.textContent=active?'संगीत थांबवा':'संगीत सुरू करा';
  }
  async function startMusic(showError=false){
    if(!cfg.music || !audio.paused || starting)return;
    starting=true;
    const request=++playRequest;
    try{
      audio.muted=false;
      audio.volume=.8;
      // Call play directly from the trusted tap/click when required by the browser.
      await audio.play();
      if(request===playRequest)hasStarted=true;
    }catch(error){
      if(request===playRequest && showError){
        toast('संगीत सुरू झाले नाही. संगीत बटण पुन्हा दाबा.');
      }
    }finally{
      if(request===playRequest)starting=false;
      musicState();
    }
  }
  if(cfg.music){
    audio.src=cfg.music;
    audio.loop=true;
    musicState();
    ['play','playing','pause','ended','error'].forEach(name=>audio.addEventListener(name,musicState));
    musicButton.addEventListener('click',()=>{
      if(starting||!audio.paused){
        userPaused=true;
        playRequest++;
        starting=false;
        audio.pause();
        musicState();
      }else{
        userPaused=false;
        startMusic(true);
      }
    });
    // Browsers may block playback until the first deliberate interaction.
    document.addEventListener('click',event=>{
      if(event.target.closest('#music-toggle, #open-invitation'))return;
      if(!hasStarted&&!userPaused&&audio.paused)startMusic(false);
    },{capture:true});
    // The invitation link is an explicit alternative to the header control.
    $('#open-invitation')?.addEventListener('click',()=>{
      if(!userPaused)startMusic(true);
    });
  }else{
    musicButton.hidden=true;
    $('#open-invitation').textContent='पूर्ण पत्रिका पाहण्यासाठी खाली जा ↓';
  }
}

function photoPath(i){return 'assets/photos/'+cfg.photos[i][0]}
function buildPhotos(container,photos,openable){container.replaceChildren();photos.forEach(([file,caption],j)=>{const fig=el('figure','slide'+(j===0?' active':''));const img=el('img');img.src='assets/photos/'+file;img.alt=caption;img.decoding='async';if(openable&&j!==0)img.loading='lazy';if(openable){const b=el('button');b.type='button';b.setAttribute('aria-label','Open '+img.alt);b.dataset.photo=j;b.append(img);fig.append(b)}else{fig.append(img)}container.append(fig)})}
buildPhotos($('#hero-slides'),cfg.heroPhotos,false);buildPhotos($('#album-slides'),cfg.photos,true);
$('#hero-slides img').fetchPriority='high';
const controllers={};
function setupSlider(root){const slides=[...root.querySelectorAll('.slide')],dots=$('.dots',root),pause=$('.pause',root);let index=0,playing=!reduced,timer=0,start=null;const thumbs=root.id==='album-slider'?$('#thumbnails'):null;const counter=root.id==='album-slider'?$('#album-count'):null;
const dotButtons=slides.map((_,i)=>{const b=el('button');b.type='button';b.setAttribute('aria-label','Show photo '+(i+1));b.addEventListener('click',()=>go(i));dots.append(b);return b});
const thumbButtons=thumbs?slides.map((slide,i)=>{const b=el('button');b.type='button';b.setAttribute('aria-label','Show '+$('img',slide).alt);const img=el('img');img.src=$('img',slide).src;img.alt='';img.loading='lazy';b.append(img);b.addEventListener('click',()=>go(i));thumbs.append(b);return b}):[];
function show(i){index=(i+slides.length)%slides.length;slides.forEach((s,j)=>{const active=j===index;s.classList.toggle('active',active);s.setAttribute('aria-hidden',String(!active));s.querySelectorAll('button').forEach(b=>b.tabIndex=active?0:-1);dotButtons[j].setAttribute('aria-current',String(active));thumbButtons[j]?.classList.toggle('active',active);thumbButtons[j]?.setAttribute('aria-current',String(active))});if(counter)counter.textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}
function schedule(){clearInterval(timer);if(playing&&!document.hidden)timer=setInterval(()=>show(index+1),Number(root.dataset.interval))}
function go(i){show(i);schedule()}
function setPlaying(v){playing=v;pause.textContent=v?'Ⅱ':'▶';pause.setAttribute('aria-label',v?'Pause slideshow':'Play slideshow');schedule()}
$('.prev',root).addEventListener('click',()=>go(index-1));$('.next',root).addEventListener('click',()=>go(index+1));pause.addEventListener('click',()=>setPlaying(!playing));
root.addEventListener('touchstart',e=>{const t=e.changedTouches[0];start={x:t.clientX,y:t.clientY}},{passive:true});root.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){root.dataset.swiped='1';go(index+(dx<0?1:-1));setTimeout(()=>delete root.dataset.swiped,350)}start=null},{passive:true});
root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1))}});document.addEventListener('visibilitychange',schedule);show(0);setPlaying(playing);return{go,setPlaying,get playing(){return playing},get index(){return index}}}
document.querySelectorAll('[data-slider]').forEach(root=>controllers[root.id]=setupSlider(root));
const eventList=$('#event-list');
cfg.events.forEach(event=>{const card=el('article','event-card '+event.theme+' reveal');const top=el('div','event-top');const date=el('div','event-date');date.append(el('strong','',event.day),el('small','',event.month));const name=el('div','event-name');name.append(el('h3','',event.name),el('p','',event.date));const motif=el('span','event-motif',event.motif);motif.setAttribute('aria-hidden','true');top.append(date,name,motif);
const body=el('div','event-body');const time=el('div');time.append(el('h4','','वेळ'),el('p','event-time',event.time));const dress=el('div');dress.append(el('h4','','वेशभूषा'),el('p','',event.dress));const swatches=el('div','swatches');swatches.setAttribute('aria-hidden','true');event.colors.forEach(color=>{const s=el('span');s.style.backgroundColor=color;swatches.append(s)});dress.append(swatches);const venue=el('div','event-location');venue.append(el('h4','',event.location?'विवाहस्थळ':'स्थळ'),el('p','',event.venue));if(event.location){const a=el('a','','विवाहस्थळाचा मार्ग पहा ↗');a.href=cfg.mapUrl;a.target='_blank';a.rel='noopener';venue.append(a)}body.append(time);if(event.dress)body.append(dress);if(event.venue)body.append(venue);card.append(top,body);eventList.append(card)});
$('#venue-name').textContent=cfg.venue;$('#venue-address').textContent=cfg.address;$('#venue-map').href=cfg.mapUrl;
const guest=new URLSearchParams(location.search).get('guest');if(guest){const name=guest.replace(/[-_]+/g,' ').trim().slice(0,80);if(name){$('#guest-greeting').textContent='प्रिय '+name+', आमच्या शुभविवाहास आपणास सस्नेह निमंत्रण.'}}
const target=Date.parse(cfg.weddingDate);function updateCountdown(){let s=Math.max(0,Math.floor((target-Date.now())/1000));const parts={days:Math.floor(s/86400),hours:Math.floor(s/3600)%24,minutes:Math.floor(s/60)%60,seconds:s%60};Object.keys(parts).forEach(k=>$('#'+k).textContent=String(parts[k]).padStart(2,'0'));if(target<=Date.now())$('.countdown-heading h2').textContent='आज आमचा शुभविवाह सोहळा'}updateCountdown();setInterval(updateCountdown,1000);
$('#save-date').addEventListener('click',()=>{const utc=new Date(target).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');const esc=s=>s.replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');const contents=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//eCards24//Wedding//EN','BEGIN:VEVENT','UID:dhairya-david-20270211@reachmeonline.co.in','DTSTAMP:'+stamp,'DTSTART:'+utc,'SUMMARY:'+esc(cfg.couple+' Wedding'),'LOCATION:'+esc(cfg.venue+', '+cfg.address),'END:VEVENT','END:VCALENDAR',''].join('\r\n');const url=URL.createObjectURL(new Blob([contents],{type:'text/calendar;charset=utf-8'}));const a=el('a');a.href=url;a.download='David-Dhairya-Wedding.ics';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)});
function shareUrl(){return location.protocol.startsWith('http')?location.href.split('#')[0]:cfg.publicUrl}
function whatsapp(message){const number=String(cfg.whatsappNumber||'').replace(/\D/g,'');window.open('https://wa.me/'+number+'?text='+encodeURIComponent(message),'_blank','noopener')}
$('#share-button').addEventListener('click',async()=>{const url=shareUrl(),text='सस्नेह निमंत्रण! '+cfg.couple+' · ११ फेब्रुवारी २०२७';if(navigator.share){try{await navigator.share({title:document.title,text,url});return}catch(e){if(e.name==='AbortError')return}}whatsapp(text+'\n'+url)});
const lightbox=$('#lightbox'),lightImg=$('img',lightbox),lightControls=$('.lightbox-controls',lightbox);let lightIndex=0,wasPlaying=false;
function showPhoto(i){lightIndex=(i+cfg.photos.length)%cfg.photos.length;lightImg.src=photoPath(lightIndex);lightImg.alt=cfg.photos[lightIndex][1];$('#light-count').textContent=(lightIndex+1)+' / '+cfg.photos.length}
$('#album-slides').addEventListener('click',e=>{const b=e.target.closest('button[data-photo]');if(!b||$('#album-slider').dataset.swiped)return;wasPlaying=controllers['album-slider'].playing;controllers['album-slider'].setPlaying(false);lightControls.hidden=false;showPhoto(Number(b.dataset.photo));lightbox.showModal()});
$('.close',lightbox).addEventListener('click',()=>lightbox.close());$('#light-prev').addEventListener('click',()=>showPhoto(lightIndex-1));$('#light-next').addEventListener('click',()=>showPhoto(lightIndex+1));lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(lightIndex-1);if(e.key==='ArrowRight')showPhoto(lightIndex+1)});lightbox.addEventListener('close',()=>{controllers['album-slider'].go(lightIndex);controllers['album-slider'].setPlaying(wasPlaying)});
if(!reduced){const petals=$('#petals');for(let i=0;i<16;i++){const p=el('i');p.style.setProperty('--x',(i*6.17+2)+'%');p.style.setProperty('--s',(6+(i%5)*2)+'px');p.style.setProperty('--t',(9+(i%6)*1.3)+'s');p.style.setProperty('--d',-(i*1.3)+'s');p.style.setProperty('--drift',(i%2===0?75:-55)+'px');petals.append(p)}if('IntersectionObserver'in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('waiting');io.unobserve(entry.target)}}),{threshold:.06});document.querySelectorAll('.reveal').forEach(n=>{if(n.getBoundingClientRect().top>innerHeight)n.classList.add('waiting');io.observe(n)})}}
