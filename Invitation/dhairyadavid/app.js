
var $=function(i){return document.getElementById(i)};
var WD=['रविवार','सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],MO=['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर'];
function mr(n){return String(n).replace(/[0-9]/g,function(d){return '०१२३४५६७८९'[Number(d)]})}
var TARGET=EDIT.date+'T'+EDIT.time+':00+05:30';

/* ---------- data ---------- */
/* fallback icons (shown if an image is missing) */
var IC={
haldi:'<circle cx="30" cy="30" r="29" fill="#fff3c4"/><path d="M8 31H52C52 46 43 54 30 54C17 54 8 46 8 31Z" fill="#fff" stroke="#c8871c" stroke-width="2"/><ellipse cx="30" cy="31" rx="22" ry="6" fill="#f6c21a"/><circle cx="22" cy="16" r="5" fill="#f08a1c"/><circle cx="32" cy="12" r="5" fill="#f59a1c"/><circle cx="40" cy="18" r="4" fill="#ffb94a"/>',
sangeet:'<circle cx="30" cy="30" r="29" fill="#2f3f7a"/><ellipse cx="30" cy="36" rx="16" ry="10" fill="#c2456f"/><ellipse cx="30" cy="36" rx="16" ry="4" fill="#f4c24a"/><path d="M38 12v14M38 12l8 3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="35" cy="26" r="3.5" fill="#fff"/>',
phere:'<circle cx="30" cy="30" r="29" fill="#fde0e8"/><path d="M30 8C38 18 41 25 30 35C19 25 22 18 30 8Z" fill="#ffb21e"/><circle cx="24" cy="44" r="8" fill="none" stroke="#c9961c" stroke-width="3"/><circle cx="36" cy="44" r="8" fill="none" stroke="#e45a86" stroke-width="3"/>',
baraat:'<circle cx="30" cy="30" r="29" fill="#fdeedd"/><use href="#kal" x="10" y="8" width="40" height="40"/><path d="M12 52H48" stroke="#c2456f" stroke-width="2" stroke-dasharray="3 3"/>',
bhoj:'<circle cx="30" cy="30" r="29" fill="#e3f2ec"/><circle cx="30" cy="32" r="20" fill="url(#br)" stroke="#6a3a08"/><circle cx="30" cy="32" r="15" fill="#fff3d6"/><circle cx="24" cy="28" r="4.5" fill="#e45a86"/><circle cx="36" cy="27" r="4.5" fill="#f59a1c"/><circle cx="30" cy="38" r="4.5" fill="#6fa88e"/>',
vidai:'<circle cx="30" cy="30" r="29" fill="#fde7ef"/><path d="M14 26H46L42 44H18Z" fill="#c2456f" stroke="#7a1838"/><path d="M16 26C16 14 44 14 44 26" fill="#e98aab" stroke="#7a1838"/><path d="M6 24H54" stroke="#8a5230" stroke-width="3" stroke-linecap="round"/><path d="M22 30V40M30 30V40M38 30V40" stroke="#f4c24a" stroke-width="2"/><circle cx="30" cy="14" r="2.5" fill="#f4c24a"/>'};

var COL=['#fff0b8','#d4daf3','#fcd6e2','#fde0c4','#d6ebe0','#f6d6e6'];
var SC=(function(){var n=22,r=92,p=[],i,o;for(i=0;i<n;i++){var a=i/n*6.2832;p.push([r*Math.cos(a),r*Math.sin(a)])}o='M'+p[0][0].toFixed(1)+' '+p[0][1].toFixed(1);var ch=2*r*Math.sin(3.1416/n)*.56;for(i=1;i<=n;i++){var q=p[i%n];o+='A'+ch.toFixed(1)+' '+ch.toFixed(1)+' 0 0 1 '+q[0].toFixed(1)+' '+q[1].toFixed(1)}return o+'Z'})();
function dd(iso){var d=new Date(iso+'T12:00:00');return {wd:WD[d.getDay()],t:mr(d.getDate())+' '+MO[d.getMonth()]+' '+mr(d.getFullYear())}}


/* Apply editable content before original animations initialize. */
function txt(sel,value){var el=document.querySelector(sel);if(el)el.textContent=value;}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
var dateInfo=dd(EDIT.date);
txt('.t-n1',EDIT.bride);txt('.t-n2',EDIT.groom);txt('.t-dt',dateInfo.t);txt('.t-vn',EDIT.venueShort||EDIT.venue);
var names=document.querySelectorAll('.nm2');names[0].textContent='आयु. '+EDIT.bride;names[1].textContent='आयु. '+EDIT.groom;
document.querySelectorAll('.arch .ln').forEach(e=>e.remove());
[EDIT.brideFamily,EDIT.groomFamily].forEach((rows,i)=>{var anchor=names[i];rows.forEach((row,j)=>{var el=document.createElement('p');el.className='ln rv';el.style.setProperty('--d',3+j+i*4);el.textContent=row[1];anchor.after(el);anchor=el;});});
document.querySelectorAll('.mng .sl,.mng .bb').forEach((e,i)=>e.textContent=EDIT.blessing[i]||'');
txt('.arch .end',EDIT.invitation);
txt('#portrait figcaption small',dateInfo.t);document.querySelector('#portrait figcaption span').innerHTML=esc(EDIT.bride)+' <i>व</i> '+esc(EDIT.groom);
txt('#fams .sub',EDIT.familyIntro);txt('.vn1',EDIT.venue);txt('.vn2',EDIT.city);txt('#rv .en',EDIT.english);
txt('#cd + p','मंगल परिणय · '+dateInfo.wd+', '+dateInfo.t+' · '+EDIT.timeLabel);
document.title=EDIT.bride+' व '+EDIT.groom+' · मंगल परिणय';
var mapURL='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(EDIT.mapQuery)+(EDIT.mapPlaceId?'&query_place_id='+encodeURIComponent(EDIT.mapPlaceId):'');
$('lm').href=mapURL;$('qrLink').href=mapURL;$('venueQR').src=EDIT.mapQR;
function photo(el,path){if(path)el.src=path;else{el.removeAttribute('src');el.style.visibility='hidden';}}
photo(document.querySelector('#boat img'),EDIT.images.openingBoat);photo($('cb'),EDIT.images.closingBoat);photo($('couplePhoto'),EDIT.images.couple);
if(EDIT.images.river)$('rv').style.backgroundImage='url('+JSON.stringify(EDIT.images.river)+')';
var sections=[['hero',$('cstage')],['mangal',document.querySelector('.mng')],['couple',$('coupleDetails')],['couple',$('portrait')],['date',$('tiles').closest('section')],['events',$('evs')],['countdown',$('cd').closest('section')],['family',$('fams')],['venue',$('venue')],['finale',$('rv')]];
sections.forEach(([key,el])=>{if(EDIT.sections[key]===false)el.hidden=true;});
if(!EDIT.sections.hero)document.querySelector('.shore').hidden=true;
EDIT.extraSections.forEach(item=>{var el=document.createElement('section');el.className='c';el.innerHTML='<h2 class="rv">'+esc(item.title)+'</h2><p class="sub rv">'+esc(item.text)+'</p>'+(item.image?'<img class="rv" style="max-width:100%;margin:16px auto" src="'+esc(item.image)+'">':'');$('rv').before(el);});
var audio=$('bgm'),music=$('musicToggle');if(!EDIT.music)music.hidden=true;else audio.src=EDIT.music;
function syncMusic(){music.textContent=audio.paused?'♫ संगीत बंद':'♫ संगीत सुरू';music.setAttribute('aria-pressed',String(!audio.paused));}
music.onclick=function(){if(audio.paused)audio.play().catch(syncMusic);else audio.pause();};audio.addEventListener('play',syncMusic);audio.addEventListener('pause',syncMusic);
if(EDIT.music)document.addEventListener('pointerdown',function start(e){if(e.target===music)return;document.removeEventListener('pointerdown',start);audio.play().catch(syncMusic);});

/* ---------- render events ---------- */
(function(){
 var h='',k=0;
 DAYS.forEach(function(D){
  var x=dd(D.d);
  h+='<div class="day rv"><div>'+x.t+'<small>'+x.wd+'</small></div></div><div class="tl"><div class="pg"></div>';
  D.ev.forEach(function(e){
   var ds=D.d.replace(/-/g,''),cal='';
   if(e.s && e.e) cal='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.n+' · '+EDIT.bride+' व '+EDIT.groom)+'&dates='+ds+'T'+e.s.replace(':','')+'00/'+ds+'T'+e.e.replace(':','')+'00&ctz=Asia/Kolkata&location='+encodeURIComponent(EDIT.mapQuery);
   var visual=e.image?'<img src="'+esc(e.image)+'" alt="">':'<div class="mehndi-mark" aria-hidden="true">✿</div>';
   var theme=esc(e.theme||'');
   h+='<article class="ev event-card theme-'+theme+'"><div class="event-top"><div class="md"><div class="rot"><svg viewBox="-100 -100 200 200"><path d="'+SC+'" fill="'+COL[k%6]+'" stroke="#d8b57a" stroke-width="2"/><circle r="84" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 5"/></svg></div><div class="ci">'+visual+'</div></div><div class="et"><div class="n">'+esc(e.n)+'</div><div class="tm">'+esc(e.t)+'</div>'+(e.note?'<p class="event-note">'+esc(e.note)+'</p>':'')+'</div></div>';
   if(e.dress) h+='<div class="event-dress"><span class="detail-label">वेशभूषा</span><div class="swatches" aria-hidden="true">'+(e.colors||[]).map(function(c){return '<i style="background:'+esc(c)+'"></i>'}).join('')+'</div><p>'+esc(e.dress)+'</p></div>';
   h+='<div class="event-place"><span class="detail-label">कार्यक्रम स्थळ</span><strong>'+esc(EDIT.venue)+'</strong><p>'+esc(EDIT.city)+'</p><div class="event-actions"><a class="event-map" href="'+esc(mapURL)+'" target="_blank" rel="noopener">स्थळ नकाशावर पहा ↗</a>'+(cal?'<a class="cal" target="_blank" rel="noopener" href="'+esc(cal)+'">कॅलेंडरमध्ये जोडा</a>':'')+'</div></div></article>';
   k++;
  });
  h+='</div>';
 });
 $('evl').innerHTML=h;
})();

/* ---------- render family ---------- */
(function(){var h='';FAM.forEach(function(f){h+='<div class="fam rv"><h3>'+f.h+'</h3>';f.g.forEach(function(g){if(g[0])h+='<h4>'+g[0]+'</h4>';h+='<ul class="'+(f.chips?'chips':'')+(f.kids?' kids':'')+'">'+g[1].map(function(n,i){return '<li style="--i:'+i+'">'+n+'</li>'}).join('')+'</ul>'});if(f.q)h+='<p class="bq">'+f.q+'<b>'+f.qb+'</b></p>';if(f.snd)h+='<p class="addr">'+esc(EDIT.senderAddress)+'<br>'+EDIT.phones.map(n=>'<a href="tel:+91'+esc(n)+'">'+esc(n)+'</a>').join(' · ')+'</p>';h+='</div>'});$('fams').insertAdjacentHTML('beforeend',h)})();

/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.ev').forEach(function(e){io.observe(e)});

/* ---------- petals ---------- */
(function(){var h='';for(var i=0;i<14;i++)h+='<svg viewBox="0 0 24 28" style="left:'+(Math.random()*100)+'%;width:'+(9+Math.random()*10)+'px;animation-duration:'+(14+Math.random()*14)+'s;animation-delay:-'+(Math.random()*24)+'s;--dx:'+((Math.random()-.5)*180)+'px;--rot:'+(Math.random()*540)+'deg"><use href="#pet"/></svg>';$('fall').innerHTML=h})();
function burst(cx,cy,n,sp){for(var i=0;i<n;i++){var e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('class','fp');e.setAttribute('viewBox','0 0 24 28');e.innerHTML='<use href="#pet"/>';e.style.left=cx+'px';e.style.top=cy+'px';e.style.width=(10+Math.random()*10)+'px';document.body.appendChild(e);
 var a=Math.random()*6.28,s=sp*(.4+Math.random()*.8);e.animate([{transform:'translate(-50%,-50%) scale(.4) rotate(0)',opacity:1},{transform:'translate('+(Math.cos(a)*s)+'px,'+(Math.sin(a)*s+80)+'px) scale(1) rotate('+(Math.random()*540)+'deg)',opacity:0}],{duration:1600+Math.random()*900,easing:'cubic-bezier(.15,.7,.3,1)'}).onfinish=(function(el){return function(){el.remove()}})(e)}}

/* ---------- scratch ---------- */
(function(){var dt=new Date(EDIT.date+'T12:00:00'),vals=[mr(dt.getDate()),MO[dt.getMonth()],mr(dt.getFullYear())],done=0,tiles=$('tiles'),list=[];
 vals.forEach(function(v,k){var t=document.createElement('div');t.className='tile';t.innerHTML='<div class="v"'+(k==1?' style="font-size:1.35rem"':'')+'>'+v+'</div><canvas width="192" height="248"></canvas>';tiles.appendChild(t);
  var c=t.querySelector('canvas'),x=c.getContext('2d'),g=x.createLinearGradient(0,0,192,248);g.addColorStop(0,'#f6d98a');g.addColorStop(.5,'#c99a3c');g.addColorStop(1,'#f2d27c');x.fillStyle=g;x.fillRect(0,0,192,248);
  x.fillStyle='#ffffff55';for(var i=0;i<14;i++)for(var j=0;j<18;j++)x.fillRect(i*14+5,j*14+5,2,2);x.fillStyle='#7a5a1a';x.font='54px serif';x.textAlign='center';x.fillText('✦',96,142);
  var dn=0,fin=0,lx=null,ly=null;
  function pt(e){var r=c.getBoundingClientRect();return[(e.clientX-r.left)*192/r.width,(e.clientY-r.top)*248/r.height]}
  function sc(e){var p=pt(e);x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=44;x.beginPath();x.moveTo(lx==null?p[0]:lx,ly==null?p[1]:ly);x.lineTo(p[0],p[1]);x.stroke();lx=p[0];ly=p[1]}
  function chk(){if(fin)return;var d=x.getImageData(0,0,192,248).data,n=0,m=0;for(var i=3;i<d.length;i+=64){m++;if(d[i]<10)n++}if(n/m>.4)rev()}
  function rev(){if(fin)return;fin=1;t.classList.add('done');var r=t.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,14,140);setTimeout(function(){c.remove()},900);
   if(++done==3){var f=$('full');f.textContent=dateInfo.wd+', '+dateInfo.t;f.classList.add('on');$('rev').style.display='none'}}
  c.addEventListener('pointerdown',function(e){dn=1;lx=ly=null;c.setPointerCapture(e.pointerId);sc(e)});
  c.addEventListener('pointermove',function(e){if(dn){sc(e);if(Math.random()<.15)chk()}});
  c.addEventListener('pointerup',function(){dn=0;chk()});list.push(rev)});
 $('rev').onclick=function(){list.forEach(function(f,i){setTimeout(f,i*220)})}})();

/* ---------- map ---------- */
$('showmap').onclick=function(){var m=$('mapc');if(m.querySelector('iframe'))return;var f=document.createElement('iframe');f.src='https://maps.google.com/maps?q='+encodeURIComponent(EDIT.mapQuery)+'&output=embed&hl=mr';f.loading='lazy';f.title='परिणय स्थळाचा नकाशा';f.onload=function(){f.style.opacity=1;m.classList.add('lo')};m.appendChild(f)};

/* ---------- countdown ---------- */
(function(){var TG=new Date(TARGET).getTime(),cd=$('cd'),U=['दिवस','तास','मिनिटे','सेकंद'],B=[];
 cd.innerHTML=U.map(function(u){return '<div class="u"><b>००</b><small>'+u+'</small></div>'}).join('');B=cd.querySelectorAll('b');
 function tk(){var df=TG-Date.now();if(df<=0){cd.innerHTML='<b style="font-size:1.6rem">मंगल परिणयाचा शुभ दिवस उजाडला आहे!</b>';return}
  var v=[Math.floor(df/864e5),Math.floor(df%864e5/36e5),Math.floor(df%36e5/6e4),Math.floor(df%6e4/1e3)];
  v.forEach(function(n,i){var s=mr(String(n).padStart(2,'0'));if(B[i].textContent!==s){B[i].textContent=s;B[i].classList.remove('tick');void B[i].offsetWidth;B[i].classList.add('tick')}})}
 tk();setInterval(tk,1000)})();

/* ---------- pond opening: boat pushes the lotus pads with scroll ---------- */
var st=$('cstage'),hero=$('hero'),cvs=$('pond'),pc=cvs.getContext('2d'),boat=$('boat'),TT=[].slice.call($('ttl').children),
 IT=[],FISH=[],RING=[],PW=0,PH=0,DPR=1,bX=0,bY=0,bVY=0,bInit=0,stOn=true,T0=0,lastRing=0,SR=64,SP=14;
new IntersectionObserver(function(a){stOn=a[0].isIntersecting}).observe(st);
var WC=EDIT.waterColors;
Object.keys(WC).forEach(function(k){document.documentElement.style.setProperty('--pond-'+k,WC[k]);});
function lotusDraw(x,r){for(var k=0;k<2;k++){var n=8,rr=k?r*.7:r,col=k?WC.flowerDark:WC.flowerLight,sk=k?WC.flowerOutlineDark:WC.flowerOutlineLight;
  for(var i=0;i<n;i++){x.save();x.rotate(i/n*6.2832+(k?.39:0));x.beginPath();x.ellipse(0,-rr*.52,rr*.27,rr*.52,0,0,6.2832);x.fillStyle=col;x.fill();x.strokeStyle=sk;x.lineWidth=1.3;x.stroke();x.restore()}}
 x.beginPath();x.arc(0,0,r*.2,0,6.2832);x.fillStyle=WC.flowerCenter;x.fill();x.fillStyle=WC.flowerCenterDark;for(var j=0;j<7;j++){x.beginPath();x.arc(Math.cos(j)*r*.1,Math.sin(j)*r*.1,1.7,0,6.2832);x.fill()}}
function padSpr(c1,c2,rim,lotus){var c=document.createElement('canvas'),R=SR;c.width=c.height=(R+SP)*2;var x=c.getContext('2d');x.translate(R+SP,R+SP);
 var g=x.createRadialGradient(-R*.25,-R*.25,R*.1,0,0,R);g.addColorStop(0,c2);g.addColorStop(1,c1);
 x.save();x.shadowColor='rgba(45,25,75,.38)';x.shadowBlur=10;x.shadowOffsetY=4;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,.24,6.2832-.24);x.closePath();x.fillStyle=g;x.fill();x.restore();
 x.lineWidth=3;x.strokeStyle=rim;x.beginPath();x.arc(0,0,R-1.5,.24,6.2832-.24);x.stroke();
 x.strokeStyle=WC.leafVeins+'66';x.lineWidth=1.6;for(var i=0;i<9;i++){var a=.55+i*.6;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*R*.88,Math.sin(a)*R*.88);x.stroke()}
 if(lotus)lotusDraw(x,R*.64);return c}
var SPR={big:padSpr(WC.leafDark,WC.leafLight,WC.leafRim,0),lot:padSpr(WC.leafDark,WC.leafLight,WC.leafRim,1),sm:padSpr(WC.smallLeafDark,WC.smallLeafLight,WC.smallLeafRim,0)};
function mk(x,y,r,k,R){return{x:x,y:y,ox:x,oy:y,hx:x,hy:y,vx:0,vy:0,r:r,k:k,a:R()*6.28,va:0,ph:R()*6.28,dr:0}}
function seed(){PW=hero.clientWidth;PH=hero.clientHeight;DPR=Math.min(2,devicePixelRatio||1);cvs.width=Math.round(PW*DPR);cvs.height=Math.round(PH*DPR);
 var r=5;function R(){r=(r*9301+49297)%233280;return r/233280}
 IT=[];var s=Math.max(46,PW/7.2),rows=Math.ceil(PH/(s*.86))+2,cols=Math.ceil(PW/s)+2;
 for(var j=-1;j<rows;j++)for(var i=-1;i<cols;i++){var x=(i+(j%2?.5:0))*s+(R()-.5)*s*.4,y=j*s*.86+(R()-.5)*s*.4;IT.push(mk(x,y,s*(.34+R()*.17),R()<.42?'lot':'big',R))}
 var nsm=Math.round(PW*PH/2600);for(var k=0;k<nsm;k++)IT.push(mk(R()*PW,R()*PH,s*(.14+R()*.1),'sm',R));
 IT.sort(function(a,b){return (a.k=='sm'?0:1)-(b.k=='sm'?0:1)});
 FISH=[0,1,2].map(function(){return{u:R()*6.28,sp:.0035+R()*.003,cx:PW*(.3+R()*.4),cy:PH*(.25+R()*.5),ax:PW*(.28+R()*.14),ay:PH*(.14+R()*.14),c:R()<.5?'#f2842a':'#f6a23a',px:0,py:0}});
 bInit=0}
function ring(x,y,a){RING.push({x:x,y:y,r:8,a:a||.5})}
hero.addEventListener('pointerdown',function(e){var b=hero.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;ring(px,py,.8);ring(px,py,.5);
 IT.forEach(function(q){var dx=q.x-px,dy=q.y-py,d=Math.hypot(dx,dy)+.1;if(d<120){var f=(120-d)*.07;q.vx+=dx/d*f;q.vy+=dy/d*f;q.va+=(dx>0?1:-1)*.01}})});
function pond(t){if(hero.clientWidth!==PW)seed();if(!T0)T0=t;
 var sr=st.getBoundingClientRect(),p=Math.max(0,Math.min(1,-sr.top/Math.max(1,st.offsetHeight-innerHeight)));
 var it=Math.min(1,(t-T0)/2600),ie=1-Math.pow(1-it,3),y0=-.38*PH+.52*PH*ie,s=Math.min(1,p/.8);s=s*s*(3-2*s);
 var ty=y0+(1.35*PH-y0)*s,py=bY;if(!bInit){bY=ty;bInit=1}bY+=(ty-bY)*.075;bVY=bY-py;bX=PW/2+Math.sin(t*.0005)*9;
 var bw=boat.offsetWidth,bh=boat.offsetHeight||bw*1.65,rx=bw*.6,ry=bh*.5,CH=Math.min(PW*.41,205);
 boat.style.transform='translate3d('+(bX-bw/2).toFixed(1)+'px,'+(bY-bh/2).toFixed(1)+'px,0) rotate('+(Math.sin(t*.0007)*2.2-Math.max(-4,Math.min(4,bVY*.25))*Math.cos(t*.0005)).toFixed(2)+'deg)';
 $('cue').style.opacity=(it>.9&&p<.03)?1:0;
 /* text appears in the boat's wake */
 TT.forEach(function(e){var cy=e.offsetTop+e.offsetHeight/2,on=e.classList.contains('on');if(!on&&bY>cy+18)e.classList.add('on');else if(on&&bY<cy-70)e.classList.remove('on')});
 /* forces */
 var n=IT.length,i,j,q;
 for(i=0;i<n;i++){q=IT[i];var dx=q.x-bX,dy=q.y-bY,ex=rx+q.r*.8,ey=ry+q.r*.8,e2=dx*dx/(ex*ex)+dy*dy/(ey*ey);
  if(e2<1){var d=Math.sqrt(e2),pu=(1-d)*5.5,nx=dx/ex,ny=dy/ey,nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;
   q.vx+=(nx*1.2+(dx>=0?.7:-.7))*pu*.55;q.vy+=ny*pu*.35+(bVY>0?bVY*.06:0);q.va+=(dx>0?1:-1)*pu*.012;q.dr=1}
  var ax=Math.abs(dx),cw=CH+q.r*.4;if(dy<0&&dy>-PH*1.6&&ax<cw){q.vx+=(dx>=0?1:-1)*(1-ax/cw)*.55;q.dr=1}
  if(q.dr){q.hx+=(q.x-q.hx)*.22;q.hy+=(q.y-q.hy)*.22;q.dr=0}else if(bY<q.oy-ry-160){q.hx+=(q.ox-q.hx)*.012;q.hy+=(q.oy-q.hy)*.012}
  q.vx+=(q.hx-q.x)*.018+Math.sin(t*.0006+q.ph)*.004;q.vy+=(q.hy-q.y)*.018+Math.cos(t*.0005+q.ph)*.003}
 for(i=0;i<n;i++){var A=IT[i];for(j=i+1;j<n;j++){var B=IT[j];if((A.k=='sm')!==(B.k=='sm'))continue;var dx2=B.x-A.x,dy2=B.y-A.y,m=(A.r+B.r)*.88;
  if(Math.abs(dx2)<m&&Math.abs(dy2)<m){var dd=dx2*dx2+dy2*dy2;if(dd<m*m&&dd>.01){var D=Math.sqrt(dd),o=(m-D)/D*.22;dx2*=o;dy2*=o;A.vx-=dx2;A.vy-=dy2;B.vx+=dx2;B.vy+=dy2;A.hx-=dx2*.3;A.hy-=dy2*.3;B.hx+=dx2*.3;B.hy+=dy2*.3}}}}
 for(i=0;i<n;i++){q=IT[i];q.vx*=.86;q.vy*=.86;q.x+=q.vx;q.y+=q.vy;q.va=q.va*.9+(q.vx*.0015);q.a+=q.va}
 /* rings from the stern while moving */
 if(Math.abs(bVY)>.6&&t-lastRing>240){ring(bX,bY-bh*.42,.55);lastRing=t}
 /* draw */
 pc.setTransform(DPR,0,0,DPR,0,0);pc.clearRect(0,0,PW,PH);
 FISH.forEach(function(f){f.u+=f.sp;var x=f.cx+f.ax*Math.sin(f.u),y=f.cy+f.ay*Math.sin(f.u*2),h=Math.atan2(y-f.py,x-f.px);f.px=x;f.py=y;
  pc.save();pc.translate(x,y);pc.rotate(h);pc.globalAlpha=.85;var w=Math.sin(t*.012+f.u*9)*.5;
  pc.fillStyle=f.c;pc.beginPath();pc.ellipse(0,0,13,5,0,0,6.2832);pc.fill();pc.beginPath();pc.moveTo(-10,0);pc.lineTo(-21,-6+w*4);pc.lineTo(-19,0);pc.lineTo(-21,6+w*4);pc.closePath();pc.fill();
  pc.fillStyle='#fff';pc.beginPath();pc.ellipse(4,-1,4,2.4,0,0,6.2832);pc.fill();pc.restore()});
 pc.globalAlpha=1;
 /* wake */
 var wa=Math.min(.55,.14+Math.abs(bVY)*.08);pc.strokeStyle='rgba(255,255,255,'+wa.toFixed(3)+')';pc.lineWidth=2;pc.lineCap='round';
 for(var sd=-1;sd<=1;sd+=2)for(var w2=0;w2<3;w2++){pc.beginPath();pc.moveTo(bX+sd*bw*(.2+w2*.08),bY-bh*.15);pc.quadraticCurveTo(bX+sd*bw*(.35+w2*.12),bY-bh*.7,bX+sd*bw*(.28+w2*.25),bY-bh*(1.2+w2*.25));pc.stroke()}
 for(i=RING.length-1;i>=0;i--){var g=RING[i];g.r+=1.4;g.a*=.975;if(g.a<.02){RING.splice(i,1);continue}pc.strokeStyle='rgba(255,255,255,'+g.a.toFixed(3)+')';pc.lineWidth=1.6;pc.beginPath();pc.ellipse(g.x,g.y,g.r,g.r*.55,0,0,6.2832);pc.stroke()}
 var S=(SR+SP)/SR;
 for(i=0;i<n;i++){q=IT[i];if(q.x<-q.r*2||q.x>PW+q.r*2||q.y<-q.r*2||q.y>PH+q.r*2)continue;var sz=q.r*S;
  pc.setTransform(DPR,0,0,DPR,0,0);pc.translate(q.x,q.y);pc.rotate(q.a);pc.drawImage(SPR[q.k],-sz,-sz,sz*2,sz*2)}
 pc.setTransform(DPR,0,0,DPR,0,0)}
if(EDIT.sections.hero!==false)seed();

/* ---------- frame loop (scroll-linked, transforms only) ---------- */
var rv=$('rv'),cb=$('cb'),rots=[],tls=[],rvOn=false,sy=0,ss=0;
new IntersectionObserver(function(a){rvOn=a[0].isIntersecting}).observe(rv);
function cache(){rots=[].slice.call(document.querySelectorAll('.rot'));tls=[].slice.call(document.querySelectorAll('.tl'))}cache();
function fr(t){sy=scrollY;ss+=(sy-ss)*.12;var vh=innerHeight;
 if(stOn&&EDIT.sections.hero!==false)pond(t);
 rots.forEach(function(e,i){e.style.transform='rotate('+(ss*.05+i*30).toFixed(2)+'deg)'});
 tls.forEach(function(l){var r=l.getBoundingClientRect();l.firstChild.style.height=Math.max(0,Math.min(r.height,vh*.62-r.top))+'px'});
 if(rvOn&&cb&&cb.isConnected){var r=rv.getBoundingClientRect(),q=Math.max(0,Math.min(1,(vh-r.top)/(r.height*.85))),w=r.width,bwid=Math.min(520,w*1.02),bh=bwid*.5,e2=1-Math.pow(1-q,3),x0=w+10,x1=(w-bwid)/2;
  cb.style.width=bwid+'px';cb.style.transform='translate3d('+(x0+(x1-x0)*e2).toFixed(1)+'px,'+(r.height*.69-bh*.93+Math.sin(t*.0016)*3).toFixed(1)+'px,0) rotate('+(Math.sin(t*.0012)*1.2).toFixed(2)+'deg)'}
 requestAnimationFrame(fr)}
requestAnimationFrame(fr);
