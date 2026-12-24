
(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var page=document.body.dataset.page||'home';
// active nav + dots
document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.dataset.nav===page)});
document.querySelectorAll('[data-dot]').forEach(function(a){a.classList.toggle('active',a.dataset.dot===page)});
// page transitions for internal links
document.querySelectorAll('a[href$=".html"],a[href="./"],a[href="index.html"]').forEach(function(a){
 a.addEventListener('click',function(e){
  var href=a.getAttribute('href');
  if(e.metaKey||e.ctrlKey||a.target==='_blank')return;
  e.preventDefault();document.body.classList.add('leaving');
  setTimeout(function(){location.href=href},reduce?0:300);
 });
});
// accent
var accents=['crimson','cyan','gold'];
function setAccent(a){document.body.dataset.accent=a;try{localStorage.setItem('aps-accent',a)}catch(e){}
 document.querySelectorAll('[data-accent-btn]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.accentBtn===a?'true':'false')});}
try{var saved=localStorage.getItem('aps-accent');if(accents.includes(saved))setAccent(saved);}catch(e){}
document.querySelectorAll('[data-accent-btn]').forEach(function(b){b.addEventListener('click',function(){setAccent(b.dataset.accentBtn)})});
// clock
var clock=document.getElementById('istClock');
if(clock){var tick=function(){try{clock.textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).toUpperCase()+' IST'}catch(e){clock.textContent=new Date().toLocaleTimeString()}};tick();setInterval(tick,1000);}
// hero letters
document.querySelectorAll('.kinetic-title .line').forEach(function(line){
 var text=line.getAttribute('data-text');line.textContent='';
 text.split('').forEach(function(ch,i){var s=document.createElement('span');s.className='letter';s.textContent=ch===' '?'\u00a0':ch;s.style.setProperty('--i',i);line.appendChild(s);});
});
setTimeout(function(){document.querySelectorAll('.kinetic-title .line').forEach(function(l){l.style.overflow='visible'})},1400);
// marquee
document.querySelectorAll('[data-marquee]').forEach(function(el){el.textContent=el.dataset.marquee.repeat(4)});
// reveals
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
// magnetic
document.querySelectorAll('.magnetic').forEach(function(btn){
 btn.addEventListener('pointermove',function(e){var r=btn.getBoundingClientRect();btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});
 btn.addEventListener('pointerleave',function(){btn.style.transform=''});
});
// cursor glow + letter physics + spotlight
var glow=document.getElementById('cursorGlow'),hero=document.querySelector('.hero'),spot=document.querySelector('.hero-spot');
var letters=[].slice.call(document.querySelectorAll('.kinetic-title .letter'));
addEventListener('pointermove',function(e){
 if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';}
 if(hero&&spot){var r=hero.getBoundingClientRect();if(e.clientY>r.top&&e.clientY<r.bottom){spot.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');spot.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');}}
 if(reduce)return;
 letters.forEach(function(l){var b=l.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2,dx=cx-e.clientX,dy=cy-e.clientY,d=Math.hypot(dx,dy);
  if(d<170&&d>0){var f=(170-d)/170;l.style.transform='translate('+(dx/d*f*16)+'px,'+(dy/d*f*16-f*10)+'px) rotate('+(dx/d*f*7)+'deg) scale('+(1+f*.08)+')';}
  else l.style.transform='';});
},{passive:true});
// hero particles
var fx=document.getElementById('heroFx');
if(fx&&hero){var fxc=fx.getContext('2d'),pts=[],mx=-999,my=-999;
 function fxResize(){var r=hero.getBoundingClientRect();fx.width=r.width;fx.height=r.height;pts=Array.from({length:reduce?0:(innerWidth<760?34:76)},function(){return{x:Math.random()*fx.width,y:Math.random()*fx.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2+.6}});}
 hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
 hero.addEventListener('pointerleave',function(){mx=my=-999});
 (function fxStep(){fxc.clearRect(0,0,fx.width,fx.height);var col=getComputedStyle(document.body).getPropertyValue('--crimson2').trim()||'#ff3b57';
  pts.forEach(function(p){var dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d>0){p.vx+=dx/d*.03;p.vy+=dy/d*.03;}p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;
   if(p.x<0)p.x=fx.width;if(p.x>fx.width)p.x=0;if(p.y<0)p.y=fx.height;if(p.y>fx.height)p.y=0;
   fxc.beginPath();fxc.arc(p.x,p.y,p.r,0,7);fxc.fillStyle=col;fxc.globalAlpha=.55;fxc.fill();fxc.globalAlpha=1;
   if(d<170){fxc.beginPath();fxc.moveTo(p.x,p.y);fxc.lineTo(mx,my);fxc.strokeStyle=col;fxc.globalAlpha=(1-d/170)*.26;fxc.stroke();fxc.globalAlpha=1;}});
  requestAnimationFrame(fxStep);})();
 fxResize();addEventListener('resize',fxResize);}
// role ticker
var ticker=document.getElementById('roleTicker');
if(ticker){var roles=['Frontend Interfaces','AI-Mentor Platform','Kinetic Portfolios','PHP & Laravel Apps','WBC Community'],ri=0;
 setInterval(function(){ticker.classList.add('swap');setTimeout(function(){ri=(ri+1)%roles.length;ticker.textContent=roles[ri];ticker.classList.remove('swap')},360)},2600);}
// falling letters playground
var canvas=document.getElementById('stage');
if(canvas){var ctx=canvas.getContext('2d'),W=0,H=0,falling=[],typed=[],playVisible=false,pointer={x:-9999,y:-9999};
 var GLYPHS='AMITPRATAPSINGHWEBCODEJSHTMLCSSREACTWBC{}<>/;=+*',COLORS=['#f6ead8','#ff3b57','#e11d3f','#c9b8a6','#ffffff'];
 function resize(){var r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);}
 function spawn(n){for(var i=0;i<n;i++){var size=22+Math.random()*44;falling.push({ch:GLYPHS[Math.floor(Math.random()*GLYPHS.length)],x:20+Math.random()*Math.max(40,W-40),y:-40-Math.random()*H*.6,vx:(Math.random()-.5)*2,vy:Math.random()*2,size:size,rot:(Math.random()-.5)*.8,vr:(Math.random()-.5)*.04,color:COLORS[Math.floor(Math.random()*COLORS.length)]});}if(falling.length>140)falling.splice(0,falling.length-140);}
 function layoutTyped(){var gap=Math.min(72,Math.max(38,(W-80)/Math.max(typed.length,1))),startX=W/2-gap*(typed.length-1)/2;
  typed.forEach(function(L,i){L.tx=startX+gap*i;L.ty=64;L.tsize=Math.min(56,gap*1.05);});}
 (function step(){ctx.clearRect(0,0,W,H);var floor=H-8;falling.forEach(function(L){
   if(L.state==='typed'){L.x+=(L.tx-L.x)*.13;L.y+=(L.ty-L.y)*.13;L.rot+=(0-L.rot)*.12;L.size+=(L.tsize-L.size)*.09;
    ctx.save();ctx.translate(L.x,L.y);ctx.rotate(L.rot);ctx.font='900 '+L.size+'px Helvetica,Arial,sans-serif';ctx.fillStyle=L.color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(L.ch,0,0);ctx.restore();return;}
   L.vy+=.35;L.x+=L.vx;L.y+=L.vy;L.rot+=L.vr;
   var dx=L.x-pointer.x,dy=L.y-pointer.y,d2=dx*dx+dy*dy;
   if(d2<12100&&d2>1){var d=Math.sqrt(d2),f=(110-d)/110*2.6;L.vx+=dx/d*f;L.vy+=dy/d*f-.4;}
   if(L.y>floor-L.size*.35){L.y=floor-L.size*.35;L.vy*=-.62;L.vx*=.86;L.vr*=.7;if(Math.abs(L.vy)<.6)L.vy=0;}
   if(L.x<16){L.x=16;L.vx*=-.7}if(L.x>W-16){L.x=W-16;L.vx*=-.7}
   ctx.save();ctx.translate(L.x,L.y);ctx.rotate(L.rot);ctx.font='900 '+L.size+'px Helvetica,Arial,sans-serif';ctx.fillStyle=L.color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(L.ch,0,0);ctx.restore();});
  requestAnimationFrame(step);})();
 function setP(e){var r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;}
 canvas.addEventListener('pointermove',setP);canvas.addEventListener('pointerdown',function(e){setP(e);spawn(10)});
 canvas.addEventListener('pointerleave',function(){pointer.x=pointer.y=-9999});
 var db=document.getElementById('dropBtn');if(db)db.addEventListener('click',function(){spawn(24)});
 new IntersectionObserver(function(es){playVisible=es[0].isIntersecting&&es[0].intersectionRatio>.3;window.__apsPlayVisible=playVisible;},{threshold:[0,.3,.6]}).observe(canvas);
 addEventListener('keydown',function(e){
  if(!playVisible||e.metaKey||e.ctrlKey||e.altKey)return;
  if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(e.key==='Backspace'){var last=typed.pop();if(last){last.state='falling';last.vx=(Math.random()-.5)*2;last.vy=0;last.vr=(Math.random()-.5)*.06;layoutTyped();}e.preventDefault();return;}
  if(!/^[a-zA-Z]$/.test(e.key)||typed.length>=14)return;
  var ch=e.key.toUpperCase(),best=null;
  falling.forEach(function(L){if(L.ch===ch&&L.state!=='typed'&&(!best||L.y>best.y))best=L;});
  if(!best){canvas.style.transform='translateX(3px)';setTimeout(function(){canvas.style.transform=''},70);return;}
  best.state='typed';best.vx=best.vy=best.vr=0;typed.push(best);layoutTyped();
 });
 resize();spawn(64);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(resize,150)});}
// project filters + modal
document.querySelectorAll('[data-filter]').forEach(function(btn){btn.addEventListener('click',function(){
 document.querySelectorAll('[data-filter]').forEach(function(b){b.classList.remove('active')});btn.classList.add('active');
 var f=btn.dataset.filter;
 document.querySelectorAll('[data-cat]').forEach(function(c){c.classList.toggle('hide',f!=='all'&&!c.dataset.cat.split(' ').includes(f))});});});
var modal=document.getElementById('projectModal');
function openModal(card){
 if(!modal)return;
 modal.querySelector('.num').textContent=card.dataset.num;
 modal.querySelector('h3').textContent=card.dataset.title;
 modal.querySelector('.modal-desc').textContent=card.dataset.desc;
 modal.querySelector('.modal-detail').textContent=card.dataset.detail;
 modal.querySelector('.stack').innerHTML=card.dataset.stack.split(',').map(function(s){return '<span>'+s.trim()+'</span>'}).join('');
 var link=modal.querySelector('.modal-link');link.href=card.dataset.link;
 modal.classList.add('open');document.body.style.overflow='hidden';
 modal.querySelector('.modal-close').focus();
}
function closeModal(){if(modal){modal.classList.remove('open');document.body.style.overflow='';}}
document.querySelectorAll('[data-project]').forEach(function(card){card.addEventListener('click',function(){openModal(card)})});
if(modal){modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
 modal.querySelector('.modal-close').addEventListener('click',closeModal);}
// progress + totop
var prog=document.getElementById('progress'),totop=document.getElementById('totop');
addEventListener('scroll',function(){var h=document.documentElement;if(prog)prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';if(totop)totop.classList.toggle('show',h.scrollTop>700);},{passive:true});
if(totop)totop.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
// keyboard: 1-5 pages, T theme, Esc modal
var pages={'1':'index.html','2':'about.html','3':'projects.html','4':'services.html','5':'contact.html'};
addEventListener('keydown',function(e){
 if(e.key==='Escape'){closeModal();return;}
 if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 if(window.__apsPlayVisible&&/^[a-zA-Z]$/.test(e.key))return;
 if(pages[e.key])location.href=pages[e.key];
 else if(e.key.toLowerCase()==='t'){var cur=document.body.dataset.accent||'crimson';setAccent(accents[(accents.indexOf(cur)+1)%accents.length]);}
});
// contact form
var form=document.getElementById('contactForm');
if(form){var err=document.getElementById('formErr');
 form.addEventListener('submit',function(e){e.preventDefault();
  var name=form.name.value.trim(),email=form.email.value.trim(),msg=form.message.value.trim(),type=form.type.value,bad=[];
  if(name.length<2)bad.push('apna naam likho');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))bad.push('sahi email likho');
  if(msg.length<10)bad.push('message detail me likho (10+ characters)');
  if(bad.length){err.textContent='Please: '+bad.join(', ')+'.';err.classList.add('show');return;}
  err.classList.remove('show');
  location.href='mailto:amitpratap112802@gmail.com?subject='+encodeURIComponent('['+type+'] Website enquiry from '+name)+'&body='+encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nType: '+type+'\n\n'+msg);
 });}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
