import * as T from './lib/three.module.min.js'
import {GLTFLoader} from './lib/GLTFLoader.js'
import {RoundedBoxGeometry} from './lib/RoundedBoxGeometry.js'
import {bindLinkage} from './linkage.js'

const pi=Math.PI, tau=pi*2
const metal=(color,metalness=.55,roughness=.31)=>new T.MeshStandardMaterial({color,metalness,roughness})
const lit=color=>new T.MeshBasicMaterial({color,toneMapped:false})
const mesh=(parent,geometry,material,x=0,y=0,z=0)=>{
 const o=new T.Mesh(geometry,material);o.position.set(x,y,z); parent.add(o);return o
}
const box=(parent,m,x,y,z,w,h,d,r=1)=>mesh(parent,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z)
const cyl=(parent,m,x,y,z,r,h)=>mesh(parent,new T.CylinderGeometry(r,r,h,64),m,x,y,z)
const band=(p,m,x,y,z,r,w,a=0,b=tau)=>{
 const o=mesh(p,new T.RingGeometry(r-w,r,144,1,a,b),m,x,y,z)
 o.rotation.x=-pi/2;return o
}
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function logo(ctx,x,y,s){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s)
 ctx.fill(new Path2D('M0 32 22 1h8L10 32zM28 8l16 24h-9L24 15zM14 32l8-12h5l4 6h-8l-4 6z'));ctx.restore()
}
function stamp(parent,map,w,h,x,y,z,ry=0,rx=0){
 const m=new T.MeshStandardMaterial({map,transparent:true,roughness:.44,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
 const plane=mesh(parent,new T.PlaneGeometry(w,h),m,x,y,z)
 plane.rotation.set(rx,ry,0,'YXZ');return plane
}
function environment(){
 // A floating-point studio with broad light boxes and a warm slit at the horizon.
 const W=512,H=256,p=new Float32Array(W*H*4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/H
  const i=4*(y*W+x),high=v>.52
  let l=high?.24+.34*v:.04+.085*(1-v)
  let r=l*.7,g=l*.85,b=l*1.05
  for(const [a,c,w,h,k,red,blue] of [[.32,.69,.056,.24,3.8,.9,1],[.68,.74,.14,.063,2.8,.85,1.09],[.122,.56,.075,.016,6,1.55,.71],[.56,.39,.015,.164,1.75,.6,1.4],[.83,.625,.01,.11,4,.77,1.17],[.25,.33,.078,.016,2,.7,1.2],[.932,.52,.086,.02,4,1.38,.69]]){
   if(Math.abs(u-a)<w&&Math.abs(v-c)<h){r+=k*red;g+=k;b+=k*blue}
  }
  p.set([r,g,b,1],i)
 }
 const e=new T.DataTexture(p,W,H,T.RGBAFormat,T.FloatType)
 e.mapping=T.EquirectangularReflectionMapping;e.needsUpdate=true;return e
}
const radial=(color,center=.35)=>texture(256,256,(c,w,h)=>{
 let g=c.createRadialGradient(128,128,0,128,128,128)
 g.addColorStop(0,color);g.addColorStop(center,color+'62');g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(0,0,w,h)
})
function detail(body){
 const cargo=body.getObjectByName('Cargo')
 const titanium=metal(0xd9e2ea,.61,.245),ink=metal(0x161b24,.48,.32),edge=metal(0x343c47,.67,.29)
 const glass=metal(0x0b1320,.63,.145),white=lit(0xe7fbff),orange=metal(0xff570e,.32,.25)
 const diode=lit(0xff5716),blue=lit(0xb8eaff),steel=metal(0x7b858e,.86,.23)
 const light=radial('#80cfff',.14),warm=radial('#ff4d09',.12)
 const flare=(p,x,y,z,map,w,h,o=.62)=>{
  const s=new T.Sprite(new T.SpriteMaterial({map,blending:T.NormalBlending,transparent:true,opacity:o,depthWrite:false,toneMapped:false}))
  s.position.set(x,y,z);s.scale.set(w,h,1);p.add(s)
 }
 const brand=texture(1024,190,(c)=>{
  c.fillStyle='#18212d';logo(c,28,24,4.1)
  c.font='bold 112px Arial'; c.letterSpacing='7px'; c.fillText('AEROTERRA',239,130,760)
 })
 const badge=texture(256,200,(c)=>{ c.fillStyle='#e2e8ef';logo(c,17,16,5) })
 const caution=texture(512,128,c=>{
  c.fillStyle='#151a1e'; c.fillRect(0,0,512,128);c.fillStyle='#e9e9e9';c.font='bold 44px monospace'
  c.fillText('AT  /  POD',20,55);c.font='26px monospace';c.fillText('MECHANICAL LOCK',20,100)
  c.fillStyle='#fc6529';for(let x=302;x<480;x+=28){c.beginPath();c.moveTo(x,97);c.lineTo(x+32,30);c.lineTo(x+48,30);c.lineTo(x+16,97);c.fill()}
 })
 // The exterior fairing sits over the open prototype upper deck.
 box(body,edge,0,190,0,92,47,290,10)
 box(body,ink,0,204,0,107,29,305,13)
 box(body,titanium,0,223,0,110,36,305,16)
 box(body,ink,0,215,0,111,14,309,6)
 box(body,titanium,0,230,0,112,29,306,14)
 box(body,glass,0,202,149,95,36,21,10)
 box(body,ink,0,197,157,74,25,9,4)
 box(body,white,0,216,155,65,2.4,2.4,1.1)
 flare(body,0,216,157,light,104,18)
 for(const s of [-1,1]){
  box(body,glass,30*s,197,162,19,8,2,1)
  box(body,white,30*s,197,163.3,14,3,1.3,.55)
  flare(body,30*s,197,165,light,36,15)
  box(body,edge,51*s,204,15,7,21,160,3)
  box(body,ink,53.5*s,208,-42,4,20,80,2)
  for(let i=0;i<10;i++)box(body,steel,55.8*s,208,-74+i*7,1,12,2,.35).rotation.x=.34
  box(body,diode,55.65*s,215,97,1.2,3,52,.58)
  box(body,blue,55.6*s,215,55,1.2,2.5,17,.5)
  box(body,edge,32*s,203,-152,32,23,10,4)
  box(body,diode,32*s,205,-158,26,4,3,1.3)
  box(body,ink,23*s,139,130,19,14,3,1.4)
  for(let j=0;j<3;j++)box(body,j===0?diode:steel,23*s+(j-1)*4,139,132,2,8,1,.4)
  stamp(cargo,brand,146,27,40.42*s,57,-6,pi/2*s)
  stamp(cargo,caution,46,11,40.52*s,30,-56,pi/2*s)
  box(cargo,ink,43*s,8,-10,3,4,188,1)
 }
 box(body,edge,0,244,-20,75,3.5,161,1.7)
 box(body,glass,0,245.4,-20,71,2,157,.9)
 stamp(body,badge,39,31,0,246.6,15,pi,-pi/2)
 for(let j=0;j<8;j++)box(body,ink,0,246.8,-84+j*7, 42+j*1.5,1.3,3,.5)

 for(let s of [-1,1])for(let z of [-114,108])cyl(body,steel,s*35.5,244.5,z,2.85,1)
 box(cargo,ink,0,49,124,56,82,9,4.3)
 stamp(cargo,badge,34,27,0,61,128.75)
 for(let j=0;j<3;j++)box(cargo,steel,0,21+j*4,129,29,1.55,1,.4)
 const scratch=texture(1024,128,(c,w,h)=>{
  c.fillStyle='#20232a';c.fillRect(0,0,w,h)
  c.lineWidth=1.5;c.strokeStyle='#080a0d'
  for(let i=-60;i<1100;i+=19){c.beginPath();c.moveTo(i,0);c.lineTo(i+16,48);c.lineTo(i+16,80);c.lineTo(i,128);c.stroke()}
  for(let y of [7,12,115,120])c.fillRect(0,y,w,2)
 })
 const rubber=metal(0xffffff,.12,.5);rubber.map=scratch
 for(const name of ['LF','LB','RF','RB']){
  const w=body.getObjectByName('Wheel'+name),r=body.getObjectByName('Rotor'+name)
  // The original toothed ring and propeller spin on independent bearings.
  mesh(w,new T.CylinderGeometry(100.83,100.83,28.8,144,1,true),rubber,0,0,0)
  band(w,ink,0,18.52,0,100.15,9)
  band(w,steel,0,18.61,0,99.5,1.25)
  band(w,titanium,0,18.6,0,97.9,3.8)
  band(w,ink,0,18.75,0,94.2,2.8)
  for(let j=0;j<3;j++){
   band(w,orange,0,18.92,0,98,4.1,.26+tau*j/3,.25)
   band(w,diode,0,18.98,0,97.45,2.5,.53+tau*j/3,.055)
  }
  mesh(w,new T.CylinderGeometry(100.7,100.7,2.65,128,1,true),edge,0,-14.3,0)
  for(let side of [-1,1]){
   const a=side>0?.23:pi+.23
   mesh(w,new T.CylinderGeometry(101,101,5,16,1,true,a,.48),ink,0,5,0)
   mesh(w,new T.CylinderGeometry(101.3,101.3,2.7,16,1,true,a+.029,.42),name[1]==='F'?white:diode,0,5,0)
   flare(w,Math.sin(a+.24)*102,5,Math.cos(a+.24)*102,name[1]==='F'?light:warm,59,14,.65)
  }
  cyl(r,edge,0,8,0,12,5)
  cyl(r,ink,0,10.5,0,9.6,2)
  cyl(r,steel,0,11.7,0,5.2,1.5)
  band(r,orange,0,12.6,0,7.9,1.55)
 }
}
export async function createAircraft(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,2,7000)
 renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08
 const gltf=await new GLTFLoader().loadAsync(new URL('./assets/aeroterra.glb',import.meta.url).href)
 const body=gltf.scene,base=new T.Group(),rig=new T.Group()
 scene.add(rig);rig.add(base);base.add(body)
 let shapes=new Map()
 const palette={Shell:[0xbfc9d4,.52,.32],Panel:[0x9aa8b6,.43,.34],Frame:[0x222934,.55,.33],Titanium:[0x606b7a,.68,.32],Rubber:[0x191c20,.09,.55],Blade:[0x272a35,.48,.32],Motor:[0x424851,.68,.26],Fastener:[0x96a5b1,.72,.29],Accent:[0xff5c19,.38,.32]}
 body.traverse(o=>{
  if(!o.isMesh)return
  const n=o.material.name
  if(!shapes.has(n))shapes.set(n,metal(...(palette[n]||palette.Frame)))
  o.material=shapes.get(n)
  o.material.vertexColors=!!o.geometry.attributes.color; o.castShadow=o.receiveShadow=true
 })
 detail(body)
 const sync=bindLinkage(body)
 const hinges=['HingeL','HingeR'].map(n=>body.getObjectByName(n))
 const pod=body.getObjectByName('Cargo')
 const rotors=['RF','LF','LB','RB'].map(n=>body.getObjectByName('Rotor'+n))
 const wheels=['RF','LF','LB','RB'].map(n=>body.getObjectByName('Wheel'+n))
 const env=environment()
 scene.environment=env;scene.environmentIntensity=.77
 const sun=(color,intensity,x,y,z)=>{
  const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l);return l
 }
 sun(0xfff5e8,2.05,480,770,310)
 sun(0xffd5b1,3.7,360,280,-500)
 sun(0xa7cfff,1.1,-600,90,70)
 scene.add(new T.HemisphereLight(0xe2ecff,0x767e9c,.4))
 const soft=radial('#000000',.57)
 const shadow=(w,d)=>{
  const o=mesh(base,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,toneMapped:false}))
  o.rotation.x=-pi/2;return o
 }
 const shadows=[shadow(780,610),shadow(520,475)]
 for(let i=0;i<4;i++)shadows.push(shadow(165,216))
 let width=0,height=0,density=0
 function draw(view){
  const {w,h,cx,cy,size,pitch,yaw,roll,fold,spin,drive,release=0,ground=0,lift=0,lens=3.12,exposure=1}=view
  const dpr=Math.min(devicePixelRatio||1,Math.max(1.1,Math.min(2,2200/w)))
  if(width!==w||height!==h||density!==dpr){
   density=dpr;width=w;height=h
   renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
  }
  camera.aspect=w/h; camera.position.z=lens*480
  camera.fov=Math.atan(h*305/size/camera.position.z)*360/pi
  camera.setViewOffset(w,h,w/2-cx,h/2-cy,w,h)
  camera.updateProjectionMatrix()
  const a=pi/2*fold,up=Math.max(0,200.98*Math.sin(a)-37.5*Math.cos(a)-155.5)
  hinges[0].rotation.z=a;hinges[1].rotation.z=-a;sync()
  pod.position.y=-release*138;pod.position.z=release*28
  rotors.forEach((o,i)=>o.rotation.y=(i%2?-1:1)*spin+i*1.9)
  wheels.forEach((o,i)=>o.rotation.y=(i===0||i===3?-1:1)*drive+i*1.6)
  rig.rotation.set(pitch,yaw,roll,'ZXY')
  base.position.y=-122+release*53
  body.position.y=up+lift
  for(let i=0;i<6;i++){
   const s=shadows[i]
   s.visible=ground>0
   s.material.opacity=ground*(i===0?.52:i===1?.69:fold*.96)
   if(i>1)s.position.set((i%2?1:-1)*115,0,(i<4?1:-1)*118)
  }
  renderer.toneMappingExposure=exposure
  renderer.render(scene,camera)
 }
 return {draw,canvas,renderer}
}
