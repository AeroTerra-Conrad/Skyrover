import {markup, linkFor, pageTitle} from './view.js'
import {icon} from './icons.js'
import {modeNames,missions,switches,soundToggle,photoList} from './pages.js'
import {download} from './business.js'
import {setSound,cue} from './sound.js'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const app=$('#app'),canvas=document.createElement('canvas'),fallback=document.createElement('img')
canvas.setAttribute('aria-hidden','true');fallback.alt='Skyrover'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let zh=false,sound=false,route,mode=0,role=0,overlay='',model,pending=false,failed=false
let moving=!reduced.matches,drag=null,angle=0,elevation=0,zoom=1,spin=0,drive=0,clock=0
let targetAngle=0,targetElev=0,targetZoom=1,last=0,change=0,intro=0,from=null,current=null,filmTime=0,playing=false,shot=-1,lastFocus=null
let host=null,mount=null,orbit=null,visible=true,dirty=true,viewport={},filmLength=26
zh=location.pathname.startsWith('/zh-cn/')
const t=(en,cn)=>zh?cn:en,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k
const ease=x=>(x=clamp(x))*x*(3-2*x)
const sceneInfo=()=>route==='product'?[
 t('Four ducted rotors carry a locked sample pod between production buildings.','四组涵道旋翼带着锁定的样件货舱，跨越生产楼宇。'),
 t('After confirmed touchdown, the rotor rings pivot to form four wheels.','确认触地后，旋翼外圈翻转，形成四个车轮。'),
 t('The same robot carries the pod along the final route to the receiving door.','同一台机器人沿地面通道行驶，直接把货舱送至收件入口。'),
 t('A quick-release mount holds the pod in flight and on the ground. Remove it at the door for the next dispatch.','快拆接口在空中和地面都能锁定货舱，到达门口后即可卸舱换件。')
]:[t('Fly between buildings. Drive to the door.','跨楼飞行，落地直达。'),t('Touch down. Turn rotor rings into wheels.','确认落地，旋翼外圈翻转成轮。'),t('One cargo pod, all the way to the lab.','同一货舱，一路送到检测室。')]
function closeMenu(){
 $('header')?.classList.remove('open')
 const btn=$('.menu')
 if(btn){btn.setAttribute('aria-expanded',false);btn.innerHTML=icon('menu',25)}
 $('#langs').hidden=true;$('.language>button').setAttribute('aria-expanded',false)
}
function render(keep=false){
 if(overlay)exitOverlay()
 $('.gallery-lightbox')?.remove()
 const before=scrollY,form=$('form'),data=form&&keep?new FormData(form):null

 if(!keep){
  route=location.pathname.split('/')[2]||'home'
  zh=location.pathname.startsWith('/zh-cn/')
  mode=0;role=0;reset(true);from=current=null
  intro=route==='home'&&moving?1:0
 }
 document.documentElement.lang=zh?'zh-CN':'en'
 document.title=pageTitle(t,route)
 const canonical=document.querySelector('link[rel=canonical]')
 if(canonical)canonical.href=new URL(linkFor(zh,route),canonical.href).href
 const alternate=document.querySelector('link[rel=alternate]')
 if(alternate){alternate.hreflang=zh?'en':'zh-CN';alternate.href=new URL(linkFor(!zh,route),alternate.href).href}
 if(app.hasAttribute('data-prerendered'))app.removeAttribute('data-prerendered')
 else app.innerHTML=markup(zh,route,sound,mode,role)
 photoIndex=0
 if(data)for(const [n,val] of data)$('form').elements.namedItem(n).value=val
 if($('form')){
  $('form').addEventListener('submit',e=>{e.preventDefault();download(t,e.currentTarget,zh)})
  $('form').addEventListener('input',()=>$('[role=status]').textContent='')
  $('select[name=role]').onchange=e=>chooseRole(+e.target.value)
 }
 scrollTo(0,keep?before:0);onScroll()
 attach($('.hero'));if(host)setLabels()
}
function chooseRole(r){
 role=r
 $$('[data-role]').forEach((b,i)=>{b.setAttribute('aria-expanded',i===role);b.nextElementSibling.hidden=i!==role})
 $('select[name=role]').value=role;$('[role=status]').textContent=''
}
function setLabels(){
 $$('.hero [data-mode],.viewer [data-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mode===mode))
 $$('.hero .plate').forEach((o,i)=>o.classList.toggle('live',i===mode))
 $('.tagline').textContent=sceneInfo()[mode]
 if(route==='product')$('.hero h1').textContent=modeNames(t)[mode]
 const button=$('.motion')
 button.hidden=mode!==0||failed
 button.innerHTML=icon(moving?'pause':'play',15)
 button.setAttribute('aria-label',moving?t('Pause motion','暂停动态'):t('Resume motion','恢复动态'))
 button.title=button.getAttribute('aria-label')
}
function reset(now=false){
 targetAngle=targetElev=0;targetZoom=1;dirty=true
 if(now){angle=elevation=0;zoom=1}
}
function chooseMode(i){
 if(mode===i){reset();return}
 from=current?{...current}:null;mode=i;change=reduced.matches?1:0;intro=0
 reset();setLabels();cue(Math.min(2,i))
}
function onScroll(){
 $('header')?.classList.toggle('pinned',scrollY>40)
 visible=!!overlay||!host||scrollY<host.offsetHeight
}
function measure(){
 if(!host)return
 viewport={w:host.clientWidth,h:host.clientHeight}
 dirty=true
}
const resizer=new ResizeObserver(measure)
function attach(el){
 resizer.disconnect();host=el;mount=host?.querySelector('.mount');orbit=host?.querySelector('.orbit')
 if(!host)return
 visible=true
 resizer.observe(el);measure()
 mount.append(model?canvas:fallback)
 if(!model&&!pending&&!failed){
  pending=true
  import(/* @vite-ignore */ '/showcase/aircraft.js').then(({createAircraft})=>createAircraft(canvas)).then(m=>{
   model=m
   if(mount){mount.replaceChildren(canvas);dirty=true;if(clock>1.6)intro=0}
  }).catch(e=>{console.warn('3D preview unavailable',e);useFallback()})
 }
 if(failed){useFallback();if($('.motion'))$('.motion').hidden=true}
 if(orbit){
  orbit.addEventListener('pointerdown',e=>{
   if(e.button!==0||failed)return
   orbit.setPointerCapture(e.pointerId)
   drag={x:e.clientX,y:e.clientY,a:targetAngle,p:targetElev}
   intro=0;dirty=true
  })
  orbit.addEventListener('pointermove',e=>{
   if(!drag||!orbit.hasPointerCapture(e.pointerId))return
   targetAngle=drag.a+(e.clientX-drag.x)*.009
   targetElev=clamp(drag.p+(e.clientY-drag.y)*.007,-1.18,1.13)
   dirty=true
  })
  orbit.addEventListener('lostpointercapture',()=>drag=null)
 }
}
function useFallback(){
 failed=true;model=null;dirty=true;intro=0;moving=false
 if(mount)mount.replaceChildren(fallback)
 document.body.classList.add('static-model')
 if(orbit){orbit.removeAttribute('tabindex');orbit.removeAttribute('aria-label')}
}
canvas.addEventListener('webglcontextlost',useFallback)
function normalView(w,h,dt){
 const big=overlay==='viewer',narrow=w<790&&h>w,lab=route==='product'||big
 const fly=mode===0,mid=mode===1,pod=mode===3,road=mode===2
 const sway=fly&&moving?1:0
 const distance=narrow? (lab?.806:.875):big?.70:lab?.50:.523
 let size=Math.min(w*distance,h*(pod?.77:big?1.06:.985))
 if(narrow&&!big)size=Math.min(size,h*(pod?.386:road?.47:.518)); if(road)size*=1.025
 const dest={
  cx:w*(big||narrow?.5:lab?.692:.701),
  cy:h*(big?.488:narrow?lab?.302:fly?.309:.313:lab?.494:fly?.49:mid?.576:.588),
  size,pitch:fly?.39:mid?.23:road?.147:.18,
  yaw:fly?-.695:mid?-.405:road?-.77:-.86,roll:fly?.17:0,
  fold:mid?.52:road?1:0,ground:lab||fly?0:1,lift:0,release:pod?1:0,
  exposure:lab?1.095:fly?1.02:1,lens:fly?2.99:3.27
 }
 let v={...dest}
 if(from&&change<1){
  change=clamp(change+dt/1.68)
  for(const prop in dest)v[prop]=mix(from[prop],dest[prop],ease(change))
  const toGround=from.fold<dest.fold
  v.fold=mix(from.fold,dest.fold,ease(toGround?(change-.35)/.65:change/.6))
  if(!lab&&from.ground!==dest.ground){
   v.cy=mix(from.cy,dest.cy,ease(toGround?change/.49:(change-.49)/.51))
   v.ground=mix(from.ground,dest.ground,ease(toGround?change/.45:(change-.55)/.45))
  }
  v.yaw+=Math.sin(change*Math.PI)*.17
 }
 if(intro>0&&model){
  intro=clamp(intro-dt/2.45)
  const k=intro**3
  v.yaw-=k*1.19;v.pitch+=k*.32;v.roll-=k*.37;v.size*=1+.36*k;v.cy+=h*k*.075;v.cx+=w*k*.066
 }
 current={...v}
 v.pitch=clamp(v.pitch+elevation+Math.sin(clock*.61)*.017*sway,-1.22,1.48)
 v.yaw+=angle+Math.sin(clock*.44)*.047*sway;v.roll+=Math.sin(clock*.71)*.022*sway
 v.size*=zoom;v.cy+=Math.sin(clock*1.2)*size*.009*sway
 if(moving){
   spin+=dt*18*clamp(1-v.fold*4)*(fly?1:clamp(1-change*4))
   if(road&&change<1&&v.fold>.96)drive+=dt*3.1
 }
 return {...v,spin,drive,w,h}
}
function filmView(w,h){
 const s=filmTime
 const shots=[
  [0,4,3,t('A sample leaves the production line.','样件离开生产线。')],
  [4,10,0,t('Skyrover flies across the campus.','Skyrover 飞越园区。')],
  [10,14,1,t('The robot lands in a shared yard.','机器人在共享降落区着陆。')],
  [14,18.5,1,t('Ground contact confirmed. The rings turn into wheels.','确认触地，旋翼外圈翻转成轮。')],
  [18.5,23,2,t('The same pod travels to the lab door.','同一货舱，送抵检测室门口。')],
  [23,26,3,'Skyrover']
 ]
 let n=shots.findIndex(([,end])=>s<end);if(n<0)n=5
 const [start,end,bg,caption]=shots[n],f=(s-start)/(end-start),k=ease(f)
 if(shot!==n){
  shot=n
  $$('.cinema .plate').forEach((p,i)=>p.classList.toggle('live',bg===i))
  $('.caption').textContent=caption;$('.caption').classList.toggle('word',n===5)
  if(playing)cue(Math.min(2,bg))
 }
 $('.seek').value=s;$('.elapsed').textContent='0:'+String(Math.floor(s)).padStart(2,'0')
 const sz=Math.min(w*.84,h*1.19)
 let v={w,h,cx:w*.5,cy:h*.48,size:sz,pitch:.26,roll:0,yaw:-.5,fold:0,release:0,lift:0,ground:0,drive:0,spin:0,lens:3,exposure:1.06}
 if(n===0)Object.assign(v,{size:sz*mix(.85,.79,k),yaw:mix(-1.58,-.76,f),pitch:.1+.21*k,release:1-ease((f-.12)/.63),cy:h*.438})
 if(n===1)Object.assign(v,{size:sz*mix(.55,.92,k),yaw:mix(.63,-.86,k),cy:h*(.43+.035*Math.sin(f*6)),cx:w*(.61-.18*f),pitch:.38-.21*f,roll:.18-.3*f,spin:f*105})
 if(n===2)Object.assign(v,{size:sz*.72,yaw:mix(-.99,-.23,f),pitch:.16,cy:h*.54,lift:280*(1-ease(f/.75)),ground:.95*ease(f/.74),spin:105+49*(f-f*f/2)})
 if(n===3)Object.assign(v,{size:sz*mix(.81,.925,k),yaw:mix(-.23,-.97,k),pitch:.16+.13*k,cy:h*.46,ground:1,fold:ease((f-.08)/.82),spin:129.5})
 if(n===4)Object.assign(v,{size:sz*mix(.56,.84,f),yaw:-.55-.48*f,pitch:.13,cy:h*(.5+.055*f),cx:w*(.64-.26*f),ground:1,fold:1,drive:f*7.3,spin:129.5})
 if(n===5)Object.assign(v,{size:sz*.65,yaw:-.92+.34*f,pitch:.32,cy:h*.41,roll:.11,spin:s*10})
 $('.caption').style.opacity=clamp((s-start)*2.5)*clamp(n===5?1:(end-s)*2.5)
 return v
}
function tick(stamp){
 requestAnimationFrame(tick)
 const dt=clamp((stamp-last)/1000,0,.1);last=stamp
 if(!host||!visible||document.hidden)return
 const isFilm=overlay==='film',smooth=reduced.matches?1:1-Math.exp(-dt*12)
 const adjusting=Math.abs(targetAngle-angle)+Math.abs(targetElev-elevation)+Math.abs(targetZoom-zoom)>.0001
 if(!dirty&&!adjusting&&(isFilm?!playing:(!intro&&(!moving||mode!==0)&&(!from||change>=1))))return
 if(moving)clock+=dt
 angle=mix(angle,targetAngle,smooth);elevation=mix(elevation,targetElev,smooth);zoom=mix(zoom,targetZoom,smooth)
 if(isFilm&&playing){
  filmTime=Math.min(filmLength,filmTime+dt)
  if(filmTime===filmLength){playing=false;playButton()}
 }
 const {w,h}=viewport;if(!w||!h)return
 const v=isFilm?filmView(w,h):normalView(w,h,dt)
 if(model)model.draw(v)
 else{
  let p=v.release>.3?4:v.fold>.75?2:v.fold>.15?1:0
  if(fallback.dataset.p!=p){fallback.src='/showcase/assets/pose'+p+'.webp';fallback.dataset.p=p}
  Object.assign(fallback.style,{top:v.cy+'px',left:v.cx+'px',width:v.size*1.14+'px'})
 }
 dirty=false
}
function playButton(){
 const n=playing?'pause':filmTime===filmLength?'replay':'play',b=$('.playback')
 b.innerHTML=icon(n,20)
 b.setAttribute('aria-label',playing?t('Pause','暂停'):n==='replay'?t('Replay','重新播放'):t('Play','播放'))
}
function openOverlay(type){
 overlay=type;lastFocus=document.activeElement;intro=0;reset(true);from=null
 const box=document.createElement('dialog')
 box.className=type==='film'?'cinema':'viewer'
 box.setAttribute('aria-label',type==='film'?t('Skyrover concept film','Skyrover 概念短片'):t('3D viewer','三维查看器'))
 box.innerHTML=`<div class="scenery">${type==='film'?['horizon','yard','lab'].map(n=>`<img class="plate" alt="" src="/showcase/assets/${n}.webp">`).join(''):''}</div>
 <div class="grade"></div><div class="mount"></div><div class="overlay-top"><span>Skyrover</span>${soundToggle(t,sound)}
 <button data-action="close" class="circle" aria-label="${t('Close','关闭')}">${icon('close',19)}</button></div>`+(type==='film'?`
 <div class="caption"></div><div class="media"><button class="playback" data-action="play" aria-label="Play"></button><span class="elapsed">0:00</span><input aria-label="${t('Seek','播放位置')}" type="range" class="seek" min="0" max="26" value="0" step="0.01"><span>0:26</span></div>`:`
 <div class="orbit" tabindex="0" aria-label="${t('Drag or use the arrow keys to rotate','拖动或按方向键旋转')}"></div><div class="hero-bottom">${switches(t,mode,route==='product')}
 <div class="zoom-tools">${['minus','reset','plus'].map((n,i)=>`<button class="circle" data-action="${n}" aria-label="${[t('Zoom out','缩小'),t('Reset view','重置视角'),t('Zoom in','放大')][i]}">${icon(n==='reset'?'replay':n,19)}</button>`).join('')}</div></div>`)
 document.body.append(box)
 document.documentElement.style.overflow='hidden';box.showModal();box.oncancel=e=>{e.preventDefault();exitOverlay()}
 attach(box)
 if(type==='film'){
  playing=true;filmTime=0;shot=-1;playButton()
  $('.seek').oninput=e=>{filmTime=+e.target.value;dirty=true;playButton()}
 }else{
  orbit.addEventListener('wheel',e=>{e.preventDefault();targetZoom=clamp(targetZoom*Math.exp(-.0015*e.deltaY),.62,1.95);dirty=true},{passive:false})
 }
 $('.overlay-top [data-action=close]').focus()
}
function exitOverlay(){
 const d=$('dialog');d.close();d.remove()
 document.documentElement.style.overflow='';overlay='';playing=false;reset(true);from=null;attach($('.hero'))
 lastFocus?.focus({preventScroll:true})
}
function togglePlay(){
 if(filmTime===filmLength)filmTime=0
 playing=!playing;playButton();dirty=true
}
function scrollSection(id){$(id).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
const actions={
 language(b){const el=$('#langs');el.hidden=!el.hidden;b.setAttribute('aria-expanded',!el.hidden)},
 menu(b){const open=$('header').classList.toggle('open');b.setAttribute('aria-expanded',open);b.innerHTML=icon(open?'close':'menu',25)},
 async sound(){sound=!sound;try{await setSound(sound)}catch{sound=false}$$('.sound').forEach(b=>b.setAttribute('aria-pressed',sound))},
 motion(){moving=!moving;intro=0;dirty=true;setLabels()},
 film(){openOverlay('film')},expand(){openOverlay('viewer')},close:exitOverlay,play:togglePlay,
 rotate(){targetAngle+=Math.PI/3;intro=0;dirty=true},reset(){reset()},
 minus(){targetZoom=clamp(targetZoom-.2,.62,1.95);dirty=true},plus(){targetZoom=clamp(targetZoom+.2,.62,1.95);dirty=true},
 brief(){scrollSection('#brief')}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('.language')){$('#langs').hidden=true;$('.language>button').setAttribute('aria-expanded',false)}
 if(!b)return
 const d=b.dataset
 if(b.closest('[data-gallery],.gallery-lightbox')){galleryAction(b);return}
 if(b.matches('a')){
  closeMenu()
  if(b.classList.contains('skip')){e.preventDefault();$('main').focus();return}
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||b.origin!==location.origin)return
  if(b.pathname===location.pathname){e.preventDefault();scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})}
  else if(b.dataset.route){e.preventDefault();history.pushState({},'',b.href);render()}
 }else if(d.action)actions[d.action](b)
 else if(d.lang){zh=d.lang==='zh';history.pushState({},'',linkFor(zh,route));render(true)}
 else if(d.mode!=null)chooseMode(+d.mode)
 else if(d.role!=null)chooseRole(+d.role)
 else if(d.step!=null){
  $$('[data-step]').forEach(btn=>{btn.setAttribute('aria-expanded',btn===b);btn.nextElementSibling.hidden=btn!==b})
  const pic=$('.product-shot img');pic.src='/showcase/assets/pose'+missions(t)[+d.step][2]+'.webp'
  if(!reduced.matches)pic.animate([{opacity:.3,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 }
})
document.addEventListener('keydown',e=>{
 if($('.gallery-lightbox')){if(['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(photoIndex+(e.key==='ArrowLeft'?-1:1));return}
 if(e.key==='Escape'&&!overlay)closeMenu()
 if(overlay==='film'&&e.code==='Space'&&!e.target.closest('button,input')){e.preventDefault();togglePlay()}
 if((e.target===orbit||overlay==='viewer')&&e.key.startsWith('Arrow')){
  e.preventDefault();intro=0;dirty=true
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')targetAngle+=e.key==='ArrowLeft'?-.32:.32
  else targetElev=clamp(targetElev+(e.key==='ArrowUp'?.21:-.21),-1.14,1.06)
 }
})
addEventListener('popstate',()=>render())
addEventListener('scroll',onScroll,{passive:true})
reduced.addEventListener('change',()=>{moving=!reduced.matches;intro=0;dirty=true;if(host)setLabels()})
history.scrollRestoration='manual'
let photoIndex=0
render();requestAnimationFrame(tick)
function showPhoto(i){
 const photos=photoList(t);photoIndex=(i+photos.length)%photos.length
 const [src,label]=photos[photoIndex]
 $$('[data-photo]').forEach(img=>{img.src='/showcase/assets/skyrover-'+src+'.webp';img.alt=label})
 $$('[data-label]').forEach(el=>el.textContent=label)
 $$('[data-count]').forEach(el=>el.textContent=(photoIndex+1)+' / '+photos.length)
}
function galleryAction(b){
 if(b.hasAttribute('data-open')){
  const box=document.createElement('dialog')
  box.className='gallery-lightbox'
  box.innerHTML='<button data-dismiss class="circle" aria-label="'+t('Close','关闭')+'">'+icon('close',20)+'</button><img data-photo alt=""><figcaption>'+$('[data-gallery] figcaption').innerHTML+'</figcaption>'
  document.body.append(box);showPhoto(photoIndex);box.onclose=()=>box.remove();box.showModal()
 }else if(b.hasAttribute('data-dismiss'))$('.gallery-lightbox').close()
 else showPhoto(photoIndex+(b.hasAttribute('data-prev')?-1:1))
}
