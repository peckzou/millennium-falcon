import {tr} from './language.js'
import * as T from 'three'

// Separate local camera space. Only the sky and the training course rotate
// with the sight. The sight housing, grips and station controls move locally.
export function createStation({group,mesh,box,disc,local,bake,ring,line,add,cushion,tex}){
 const scene=new T.Scene(), frame=group(scene),dial=group(scene)
 const tau=Math.PI*2, sides=[-1,1],black=0x141619,iron=0x34373a,steel=0x737579,bone=0xc8bfb1,gold=0xb58147
 const keyLight=new T.PointLight(0xffe3c9,2.7,3.1),rim=new T.PointLight(0x99dfff,1.75,3.2),pulse=new T.PointLight(0xff5226,0,3)
 keyLight.position.set(-.62,.41,.005);rim.position.set(.81,.31,-.44);pulse.position.set(0,.18,-1.26)
 scene.add(keyLight,rim,pulse,new T.HemisphereLight(0xcebba4,0x707782,.87))
 function hoop(r,w,z,c){ring(0,0,z,r,w,c,0)}
 function arc(r,t,z,a,b,c){
  const shape=new T.TorusGeometry(r,t,7,32,b-a)
  add(shape,c,0,0,z,1,1,1,0,0,a)
 }
 // Faceted padded pressure surround and worn inner bearing.
 const wall=new T.MeshStandardMaterial({color:0x272422,map:tex.lining,roughness:.78})
 mesh(frame,new T.RingGeometry(.828,4,64),wall,0,0,-1.615)
 for(let [r,w,z,c] of [[.826,.036,-1.597,black],[.872,.057,-1.55,steel],[.905,.028,-1.472,iron],[.94,.015,-1.41,bone],[1.048,.047,-1.39,black],[1.176,.061,-1.39,steel],[1.287,.043,-1.32,black],[.361,.014,-1.679,iron],[.344,.005,-1.663,steel]])hoop(r,w,z,c)
 for(let i=0;i<40;i++){
  const a=tau*i/40
  local(0,0,0,0,()=>{
   add(cushion,i%5===1?0x554e45:0x484542,0,1.509,-1.385,.226,.622,.182)
   box(black,0,1.207,-1.295,.176,.084,.036)
   box(i%2?iron:steel,0,1.078,-1.38,.149,.115,.143)
   box(black,0,1.078,-1.304,.112,.09,.008)
   for(let k=-2;k<3;k++)box(steel,.019*k,1.078,-1.295,.009,.083,.014)
   disc(black,0,.872,-1.488,.025,.033,Math.PI/2)
   disc(bone,0,.872,-1.471,.014,.013,Math.PI/2)
   box(iron,0,.872,-1.463,.019,.004,.002,0,0,i*1.53)
   if(!(i%5)){
    box(iron,0,.589,-1.657,.031,.47,.042)
    box(steel,.012,.589,-1.633,.005,.466,.011)
    box(black,0,.759,-1.619,.059,.13,.049)
    box(gold,0,.746,-1.592,.057,.008,.011)
    for(const k of sides)disc(steel,0,.746+k*.033,-1.588,.007,.014,Math.PI/2)
   }
  },0,a)
 }
 for(const s of sides){
  for(let k=0;k<4;k++)arc(1.244+k*.032,.013,-1.225,s<0?1.87:.069,s<0?3.104:1.27,[0x775338,black,steel,iron][k])
  for(let j=0;j<7;j++){
   box(black,s*(1.074+j*.04),.22,-1.143,.028,.746,.271)
   box(j%3?iron:steel,s*(1.074+j*.04),.23,-.999,.022,.688,.021)
  }
  // Braided looms tucked behind the plate and a series of retaining clips.
  for(let k=0;k<4;k++){
   const curve=new T.CatmullRomCurve3([
    [.59,.754,-1.264],[.804,.623,-1.133],[.912,.419,-1.077],[1.04,.261,-.996],[1.068,-.204,-.957],[.895,-.502,-.864]
   ].map(([x,y,z])=>new T.Vector3(s*(x+k*.031),y,z+k*.014)))
   add(new T.TubeGeometry(curve,34,.013,8,false),[0x77513b,0x252629,steel,0x362728][k],0,0,0)
  }
  for(let j=0;j<4;j++){
   const y=.242-j*.129
   box(iron,s*1.102,y,-.867,.173,.031,.05)
   for(const d of sides)disc(steel,s*(1.102+d*.061),y,-.84,.011,.016,Math.PI/2)
  }
  for(let j=0;j<5;j++){
   const k=.951+j*.064
   box(black,s*k,-.404,-.861,.058,.247,.082)
   for(let m=0;m<6;m++)box(m===2?gold:steel,s*k,-.313-m*.034,-.815,.049,.016,.021)
  }
  line(black,[s*.264,-.57,-.84],[s*.898,-.526,-.871],.103)
  line(steel,[s*.264,-.57,-.748],[s*.898,-.526,-.779],.018)
  line(black,[s*.882,-.47,-.912],[s*.926,.567,-1.18],.055)
  box(0x393532,s*.574,-.491,-.883,.407,.137,.084)
  for(let j=0;j<15;j++)box(j%2?steel:black,s*(.409+j*.024),-.49,-.831,.013,.119,.024)
 }
 bake(frame)
 for(let j=0;j<144;j++)local(0,0,0,0,()=>{
  box(j%12?steel:0xfad88a,0,.982,-1.414,j%12?.008:.019,j%6?.028:.058,.016,0,0,0,j%6===0)
 },0,j*tau/144)
 bake(dial)
 const panels=[],buttons=[],lamps=[],banks=[]
 function screen(p,x,y,z,w,h,sw,sh){
  const el=document.createElement('canvas');el.width=sw;el.height=sh
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const face=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z)
  return {c:el.getContext('2d'),map,face}
 }
 function drawKey(k,title){
  if(k.title===title)return
  k.title=title
  const {c,map}=k.surface
  c.fillStyle='#12181a';c.fillRect(0,0,320,120)
  c.font='bold 67px sans-serif';c.fillStyle=k.color;c.textAlign='center';c.fillText(title,160,84,308)
  map.needsUpdate=true
 }
 for(const s of sides){
  const p=group(scene,.746*s,-.078,-1.094);p.rotation.y=-s*.42;banks.push(p)
  add(cushion,black,0,.017,-.056,.408,.931,.176)
  add(cushion,steel,0,.022,.013,.386,.872,.046)
  box(iron,0,.022,.032,.37,.842,.029)
  for(const a of sides)for(const b of sides){
   disc(black,a*.164,b*.396+.024,.054,.012,.017,Math.PI/2)
   box(steel,a*.164,b*.396+.024,.064,.016,.004,.003,0,0,a*.563)
  }
  box(black,0,.18,.06,.319,.313,.055)
  box(0x867d6f,0,.18,.089,.293,.284,.013)
  box(black,0,.18,.097,.279,.274,.019)
  panels.push(screen(p,0,.18,.109,.253,.248,384,384))
  for(let k=0;k<11;k++){
   box(black,(k-5)*.026,.371,.051,.023,.052,.031)
   box(k===3||k===4?0xffbd64:k%4?0xa8eaff:iron,(k-5)*.026,.371,.067,.017,.033,.007,0,0,0,k%4!==0)
  }
  for(let k=0;k<10;k++){
   const x=(k-4.5)*.028
   box(black,x,-.012,.076,.027,.044,.031)
   const lamp=mesh(p,new T.BoxGeometry(.019,.032,.009),new T.MeshBasicMaterial(),x,-.012,.096)
   lamps.push(lamp)
  }
  for(const i of [0,1]){
   const y=-.123-.156*i
   box(black,0,y,.064,.298,.146,.059)
   const key=group(p,0,y,.092)
   const color=i?'#b2e6ec':'#ffd698'
   buttons.push({key,color,t:0,surface:screen(key,0,0,.036,.21,.078,320,120)})
   for(const a of sides)disc(steel,a*.127,y,.098,.007,.014,Math.PI/2)
  }
  bake(p)
  for(let k of buttons.slice(-2)){
   add(cushion,0x777364,0,0,.014,.239,.116,.039)
   box(black,0,0,.031,.224,.102,.007)
   bake(k.key)
  }
 }
 const ray=new T.Raycaster()
 function pick(camera,x,y){
  ray.setFromCamera({x,y},camera)
  return buttons.findIndex(b=>ray.intersectObject(b.surface.face,false).length)
 }
 function update({dt,time,pan,tilt,trigger,heat,locked,hits,kick,mark,burst,assist,zoom,align,power,bank}){
  dial.rotation.z=pan
  pulse.intensity=kick*kick*2.62+(locked?.41+.33*Math.sin(time*13):0)
  keyLight.intensity=[1.34,2.7,4.67][power]
  for(let k=0;k<lamps.length;k++){
   const side=k>=10,t=k%10
   const lit=side?heat*10>t:trigger&&kick*10>t
   lamps[k].material.color.setHex(locked?0xff3512:lit?(side?0xffa653:0x9df6ff):0x293437)
  }
  const text=[burst?'三连发':'连发',assist?'辅助':'手动',zoom?'还原':'放大',align?'归位中':'回中']
  buttons.forEach((b,i)=>{b.source=text[i];drawKey(b,tr(text[i]));b.t=Math.max(0,b.t-dt);b.key.position.z=.092-.024*Math.min(1,b.t*18)})
  panels.forEach(({c,map},i)=>{
   const fg=i?'#f8bf73':'#90ebeb',x=192
   c.fillStyle='#051317';c.fillRect(0,0,384,384);c.fillStyle=fg;c.textAlign='left'
   c.font='bold 35px monospace';c.fillText(i?'THERMAL':'AZ / EL',19,45)
   c.textAlign='right';c.fillText(i?(locked?'HOLD':mark?'HIT':'RDY'):bank>0?'UP':'DN',364,45)
   c.strokeStyle=fg;c.lineWidth=3
   for(let j=-13;j<=13;j++){
    const a=j*.103
    c.beginPath();c.moveTo(x+Math.sin(a)*122,226-Math.cos(a)*122);c.lineTo(x+Math.sin(a)*(j%3?130:143),226-Math.cos(a)*(j%3?130:143));c.stroke()
   }
   const a=i?heat*2.68-1.34:Math.atan2(Math.sin(pan),Math.cos(pan))*.425
   c.lineWidth=8;c.strokeStyle=i&&heat>.7?'#fa583b':fg;c.beginPath();c.moveTo(x,226);c.lineTo(x+Math.sin(a)*116,226-Math.cos(a)*116);c.stroke()
   c.textAlign='center';c.font='bold 48px monospace';c.fillText(i?Math.round(heat*100)+' %':Math.round(180*Math.atan2(Math.sin(pan),Math.cos(pan))/Math.PI)+'°',x,288)
   c.font='bold 33px monospace';c.fillText(i?'HITS   '+String(hits).padStart(3,'0'):'EL   '+Math.round(tilt*180/Math.PI)+'°',x,357)
   c.fillStyle='#080a122e';for(let n=0;n<384;n+=5)c.fillRect(0,n,384,2)
   map.needsUpdate=true
  })
  return text
 }
 function relabel(){for(const b of buttons)if(b.source)drawKey(b,tr(b.source))}
 return {scene,banks,buttons,pick,update,relabel}
}
