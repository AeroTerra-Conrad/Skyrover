import {logo,icon} from './icons.js'
export const nav=['home','about','product','business']
export const modeNames=t=>[t('Flight','飞行'),t('Transition','变形'),t('Ground','行驶'),t('Cargo pod','货舱')]
export const missions=t=>[
 [t('Load','装舱'), t('Pack the sample in its pod and check the underside lock before departure.','将样件装入货舱，出发前检查机腹锁扣。'),4],
 [t('Fly','飞行'),t('Cross the gap between buildings on the flight path agreed for the site.','按园区确认的航线跨越楼宇之间的道路。'),0],
 [t('Land','降落'),t('Touch down in a shared yard. The wheels stay folded until ground contact is confirmed.','在共享降落区着陆。确认触地前，轮组保持飞行姿态。'),3],
 [t('Switch','变形'),t('Self-locking actuators turn the four rotor surrounds into wheels while the pod stays secured.','自锁式电动推杆带动四个旋翼外圈翻转成车轮，货舱保持锁定。'),1],
 [t('Approach','接近'),t('Roll along the designated walkway to the inspection entrance with the same sample on board.','沿指定通道驶向检测室入口，样件全程留在原舱。'),2],
 [t('Exchange','交接'),t('The recipient can open the pod or detach it and fit a preloaded replacement.','收件人可打开货舱取件，也可以卸下整舱并换上预装货舱。'),4],
 [t('Return','返程'),t('Check the vehicle and pod, then send the empty pod back on the return trip.','复核机体和货舱状态，返程时将空舱带回。'),5]
]
export function header(t,route,zh,sound){
 const titles=[t('Home','首页'),t('About Us','关于我们'),t('Product','产品'),t('Business','商业合作')]
 return `<a href="#main" class="skip">${t('Skip to content','跳至正文')}</a>
 <header><a class="wordmark" href="#home" aria-label="AeroTerra">${logo}</a>
 <nav id="navigation" aria-label="${t('Main navigation','主导航')}">${nav.map((key,i)=>`<a href="#${key}" ${route===key?'aria-current="page"':''}>${titles[i]}</a>`).join('')}</nav>
 <div class="utilities">
 <button class="sound" aria-label="${t('Ambient sound','环境音效')}" aria-pressed="${sound}" data-action="sound"><span class="wave">${[5,12,19,10,15,7].map((h,i)=>`<i style="height:${h}px;animation-delay:-${i*117}ms"></i>`).join('')}</span></button>
 <span class="divide"></span><div class="language"><button data-action="language" aria-controls="langs" aria-expanded="false" aria-label="${t('Language, English','语言，简体中文')}">${icon('globe',19)}${zh?'中文':'EN'}${icon('down',14)}</button>
 <div id="langs" hidden><button data-lang="en">English ${zh?'':icon('check',15)}</button><button data-lang="zh">简体中文 ${zh?icon('check',15):''}</button></div></div>
 <button class="menu" data-action="menu" aria-controls="navigation" aria-expanded="false" aria-label="${t('Menu','菜单')}">${icon('menu',25)}</button></div></header>`
}
const sketches=[
 '<ellipse cx="10" cy="8" rx="8.3" ry="2.9"/><ellipse cx="38" cy="8" rx="8.3" ry="2.9"/><path d="M2 8v3c0 4 16 4 16 0V8m12 0v3c0 4 16 4 16 0V8M18 9h12l-2 6h-8zM21 15v6h6v-6M10 5V3m28 2V3"/>',
 '<path d="M17 7h14l-2 6H19zM20 13v7h8v-7M16 9l-4 2m20-2 4 2M4 9V4h5m30 0h5v5"/><g transform="rotate(44 9 15)"><rect x="6" y="7" width="6" height="16" rx="2"/></g><g transform="rotate(-44 39 15)"><rect x="36" y="7" width="6" height="16" rx="2"/></g>',
 '<rect x="8" y="8" width="6" height="15" rx="1.8"/><rect x="34" y="8" width="6" height="15" rx="1.8"/><path d="M14 13h5m10 0h5M16 3h16v5H16zM19 8v10h10V8M4 23h40"/>',
 '<path d="M14 5h20v15H14zM15 9h18M21 9v3h6V9"/>'
]
export function switches(t,idx,full=false){
 return `<div class="modes" role="group" aria-label="${t('View configuration','选择构型')}">${modeNames(t).slice(0,full?4:3).map((name,i)=>`<button data-mode="${i}" aria-pressed="${i===idx}"><svg aria-hidden="true" width="37" height="23" viewBox="0 0 48 26" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65">${sketches[i]}</svg>${name}</button>`).join('')}</div>`
}
export const soundToggle=(t,sound)=>`<button class="sound circle" aria-label="${t('Ambient sound','环境音效')}" aria-pressed="${sound}" data-action="sound"><span class="wave">${[5,12,19,10,15,7].map((h,i)=>`<i style="height:${h}px;animation-delay:-${i*117}ms"></i>`).join('')}</span></button>`
export function stage(t,idx,product){
 return `<section class="hero ${product?'studio':'flight'}" aria-label="Skyrover">
 <div class="scenery" aria-hidden="true">${product?'':['horizon','yard','lab'].map((n,i)=>`<img class="plate${i===idx?' live':''}" src="/showcase/assets/${n}.webp" alt="">`).join('')}</div>
 <div class="grade"></div><div class="mount"></div>
 <div class="orbit" role="group" aria-label="${t('Rotate the 3D model with a drag or the arrow keys','拖动或按方向键旋转三维模型')}" tabindex="0"></div>
 <div class="hero-copy">
 <div class="eyebrow">${product?t('Interactive 3D model','交互式三维模型'):t('Air–Ground Delivery Robot','空地一体配送机器人')}</div>
 <h1>${product?modeNames(t)[idx]:'Skyrover'}</h1>
 <p class="tagline">${product?t('Four ducted rotors carry a locked sample pod between production buildings.','四组涵道旋翼带着锁定的样件货舱，跨越生产楼宇。'):t('Fly between buildings. Drive to the door.','跨楼飞行，落地直达。')}</p>
 <div class="hero-buttons">${product?`<button class="pill outline" data-action="reset">${icon('replay',18)}${t('Reset view','重置视角')}</button>`:`<a class="pill" href="#product">${t('Explore Product','探索产品')}</a><button class="film-cta" data-action="film"><span>${icon('play',15)}</span>${t('Watch Film','观看短片')}</button>`}</div></div>
 <div class="hero-bottom">${switches(t,idx,product)}
 <div class="view-controls"><button data-action="motion" class="motion" aria-label="${t('Pause motion','暂停动态')}">${icon('pause',16)}</button>
 <button class="rotate" data-action="rotate">${icon('spin',27)}<span>${t('Drag to rotate','拖动旋转')}</span></button>
 <button class="circle fullscreen" data-action="expand" aria-label="${t('Expand model viewer','全屏查看模型')}">${icon('expand',20)}</button></div></div></section>`
}
export function strip(t){
 return `<section class="invite"><div><div class="eyebrow">${t('Partnerships','商业合作')}</div><h2>${t('Which route would you test?','你想试点哪条路线？')}</h2></div><a class="pill" href="#business">${t('Plan a pilot','制定试点方案')}</a></section>`
}
export function homeMore(t){
 const list=missions(t)
 return `<section class="mission body-pad" id="mission"><div class="mission-copy"><div class="eyebrow">${t('A sample’s journey','样件的旅程')}</div>
 <h2>${t('From line to lab.','从产线到检测室。')}</h2><p>${t('After a tooling change, an entire production line may be waiting on one inspection. See how Skyrover carries a precision sample from the workshop to the lab.','一次换模后，一条产线可能都在等待首件检测结果。跟随 Skyrover，看一件精密样件如何从车间送到检测室。')}</p></div>
 <div class="journey"><div class="product-shot"><img loading="lazy" src="/showcase/assets/pose4.webp" alt="Skyrover"></div>
 <div class="steps">${list.map(([n,desc],i)=>`<div class="step"><button data-step="${i}" aria-expanded="${i===0}"><span>0${i+1}</span>${n}${icon('plus',20)}</button><p ${i===0?'':'hidden'}>${desc}</p></div>`).join('')}</div></div></section>${strip(t)}`
}
export function productMore(t){
 const details=[
  [t('One set of four rings','四个外圈，两种用途'),t('In flight, each ring surrounds a propeller. After landing, electric linear actuators pivot the rings into wheels. The pod stays supported throughout the change.','飞行时，四个外圈围绕螺旋桨。落地后，电动推杆将外圈翻转为车轮。切换期间，货舱始终由机体承托。'),1],
  [t('Touchdown comes first','先确认触地，再展开轮组'),t('The controller keeps wheel deployment locked until it confirms ground contact. Mechanical self-locking then holds the chosen position without continuous actuator power.','控制系统在确认触地前禁止展开轮组。切换完成后，机械自锁能保持当前姿态，无需推杆持续供电。'),2],
  [t('A pod that stays with the sample','样件始终留在同一个货舱里'),t('The underside mount locks a removable pod to the chassis. At the lab door, a technician can take the sample or swap in a preloaded pod for the return trip.','机腹接口将可拆卸货舱锁在底盘上。到达检测室门口后，技术人员可以取出样件，或更换已装好返程物品的货舱。'),4]]
 return `<section class="body-pad details"><div class="eyebrow">${t('Engineering','工程设计')}</div><h2>${t('How it works.','工作原理。')}</h2>
 ${details.map(([name,desc,i])=>`<article><div class="component"><img loading="lazy" src="/showcase/assets/pose${i}.webp" alt="${name}"></div><div><h3>${name}</h3><p>${desc}</p></div></article>`).join('')}
 <aside><h3>${t('Prototype status','原型进展')}</h3><p>${t('Bench tests and field demonstrations have verified flight, wheeled movement, the landing interlock and pod retention during switching. Payload limits, endurance and repeatability under factory conditions are still being evaluated. The 3D exterior is a design visualization.','台架测试和场地演示已经验证飞行、轮式行驶、着陆互锁和切换时的货舱锁定。工厂条件下的载荷上限、续航与重复运行表现仍在评估。三维外观为设计效果展示。')}</p></aside></section>${gallery(t)}${strip(t)}`
}
export function about(t){
 return `<section class="page-cover about-cover"><div class="eyebrow">${t('About us','关于我们')}</div><h1>${t('AeroTerra','AeroTerra 团队')}</h1><p>${t('We started with a love of flying. A factory floor gave us a reason to land.','我们因为热爱飞行走到一起，在工厂里找到了落地的理由。')}</p></section>
 <section class="body-pad story"><div class="story-text"><div class="eyebrow">${t('Our starting point','起点')}</div><h2>${t('What happens after landing?','落地之后呢？')}</h2></div><div>
 <p>${t('Our first drones carried cameras. We flew to explore new places and photograph familiar ones from a different angle. Through our families and time around factories, we began to notice a very different use for flight.','最初，我们用无人机航拍，探索新地方，也从空中重新认识熟悉的风景。通过家人的经历和对工厂的观察，我们逐渐看到了飞行的另一个用途。')}</p>
 <p>${t('A machined part might be just a few buildings away from inspection. Yet a courier has to follow a perimeter road, and a technician may need to leave the lab to collect it. Flying across the road solves only part of that trip.','一件刚加工好的样件，可能与检测室只隔着几栋楼。送件人却要绕行园区道路，检测员还得离开工位去取件。飞过这段路，也只完成了其中一程。')}</p>
 <p>${t('That last stretch shaped Skyrover. We built a prototype that can land in a shared yard, turn its rotor surrounds into wheels and carry the same sample to the receiving door.','最后这一段路，决定了 Skyrover 的样子。我们做出一台原型机，能在公共场地降落，将旋翼外圈翻转为车轮，载着原来的样件继续驶向收件入口。')}</p></div></section>
 <section class="lab-story"><div class="workbench"><img src="/showcase/assets/team.webp" loading="lazy" alt="${t('AeroTerra team members assembling the Skyrover prototype','AeroTerra 团队成员装配 Skyrover 原型机')}"></div><div><div class="eyebrow">${t('Our work','我们的工作')}</div>
 <h2>${t('Building the prototype.','让想法飞起来。')}</h2><p>${t('Our team works across mechanical design, embedded controls, prototype testing and business research. We’re looking for manufacturing and logistics partners to test complete, repeated delivery runs with representative samples.','团队成员共同承担机械设计、嵌入式控制、原型测试和商业调研。我们正寻找制造与物流合作伙伴，在接近实际生产的条件下，用代表性样件反复验证完整配送流程。')}</p><a class="pill outline" href="#product">${t('Explore Product','探索产品')}</a></div></section>${strip(t)}`
}
export function footer(t){
 return `<footer><a class="wordmark" href="#home">${logo}</a><small>© 2026 ${t('AeroTerra','AeroTerra 团队')}</small><div>${[t('Home','首页'),t('About Us','关于我们'),t('Product','产品'),t('Business','商业合作')].map((n,i)=>`<a href="#${nav[i]}">${n}</a>`).join('')}</div></footer>`
}

export const photoList=t=>[
 ['prototype-flight',t('Skyrover prototype in flight configuration','Skyrover 原型机的飞行构型')],
 ['prototype-ground',t('Skyrover prototype in ground configuration','Skyrover 原型机的地面构型')],
 ['cad-exploded',t('Exploded CAD view of the assembly','整机 CAD 爆炸视图')],
 ['cad-pod',t('Cargo pod design','货舱 CAD 设计图')]
]
function gallery(t){
 const [src,label]=photoList(t)[0]
 return `<section data-gallery class="gallery body-pad">
 <div class="eyebrow">${t('Development archive','研发记录')}</div>
 <h2><img src="/showcase/assets/symbol.png" loading="lazy" alt="">${t('Inside Skyrover.','走近 Skyrover。')}</h2>
 <div class="archive"><figure>
 <button data-open aria-label="${t('Enlarge photograph','放大图片')}"><img data-photo src="/showcase/assets/skyrover-${src}.webp" alt="${label}" loading="lazy"><span class="circle">${icon('expand',18)}</span></button>
 <figcaption><span data-label>${label}</span><div class="gallery-nav"><button data-prev aria-label="${t('Previous image','上一张')}">${icon('left',18)}</button>
 <span data-count>1 / 4</span><button data-next aria-label="${t('Next image','下一张')}">${icon('right',18)}</button></div></figcaption>
 </figure><figure><video controls preload="metadata" playsinline aria-label="${t('Exploded CAD animation','整机爆炸动画')}" src="/videos/skyrover-exploded.mp4"></video>
 <figcaption>${t('Design animation · Exploded assembly','设计动画 · 整机爆炸视图')}</figcaption></figure></div></section>`
}
