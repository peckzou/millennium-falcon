import {tr} from './language.js'
import {circuits} from './systems.js'
import * as T from 'three'

// The flight console is shared by the seated and walkable versions of the ship.
// Positions are relative to the centre of the canopy collar.
export function createRig({cabin,group,mesh,box,disc,local,bake,ring,line,add,cushion,ball,tex}){
 const pi=Math.PI,sides=[-1,1],lamp=0xffedd1,iron=0x25282b,ash=0x92928c,ink=0x101418,metal=0x565961,edge=0xbab5ab
 const nodes=[],targets=[],deck=group(cabin)
 deck.name='Flight control console'
 const controlData=[
  ['CABIN','舱内照明',['夜航','标准','检修'],'调节舱内工作灯，影响驾驶舱与步行甲板',1],
  ['SCOPE','雷达量程',['200 m','500 m','900 m'],'改变中央圆形雷达的显示范围',1],
  ['TRIM','转向响应',['平稳','灵敏'],'改变转向速度与自动回正的力度',0],
  ['DRIVE','巡航推力',['低速','巡航','高速'],'设定松开加速键后的巡航速度',1],
  ['GRID','能源分配',['均衡','护盾','推进'],'选择护盾恢复或推进储能优先',0],
  ['PULSE','脉冲模式',['连发','短点射'],'切换虚构光束的连发或三次脉冲',0],
  ['TRACK','瞄准辅助',['手动','辅助'],'切换训练无人机的方向辅助',1],
  ['HUD','飞行显示',['精简','完整'],'切换飞行标记与边缘方向提示',1]
 ]
 const state=controlData.map(a=>a[4])
 // A row of momentary preset keys below the eight main switches. Red end
 // keys restore the settings for their own side of the flight console.
 const presets=[
  [0,0,'NIT'],[0,1,'STD'],[0,2,'INS'],[1,0,'200'],[1,1,'500'],[1,2,'900'],[2,0,'LO'],[2,1,'HI'],[-1,0,'RST'],
  [-1,1,'RST'],[3,0,'17'],[3,1,'32'],[3,2,'56'],[4,0,'BAL'],[4,1,'DEF'],[4,2,'AUX'],[5,0,'RPT'],[5,1,'3X']
 ]
 const keys=[],keyLight=[]
 function region(id,w,h,x,y,z){
  const hit=group(deck,x,y,z)
  hit.userData={control:id,w,h};targets.push(hit)
 }
 function brief(id){
  if(id===37)return '指示灯自检'
  if(id>=26){const [key,name,values]=circuits[id-26];return name+' · '+values[readUtility(id-26)]}
  if(id<8){const q=controlData[id];return q[1]+' · '+q[2][state[id]]}
  const [f,v]=presets[id-8]
  return f===-1?(v?'右侧 05 – 08':'左侧 01 – 04')+' · 恢复默认':controlData[f][1]+' · '+controlData[f][2][v]
 }
 function legend(id){
  if(id<0)return '点击仪表控件　·　1 – 8 主控　·　底排为全船系统'
  if(id===37)return '指示灯自检　·　短暂点亮指示灯，保持所有设置'
  if(id>=26)return brief(id)+'　'+circuits[id-26][3]
  if(id<8)return brief(id)+'　'+controlData[id][3]
  return '预设　/　'+brief(id)
 }
 function surface(p,w,h,x,y,z,n=512,m=256){
  const elem=document.createElement('canvas');elem.width=n;elem.height=m
  const texture=new T.CanvasTexture(elem)
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
  const face=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}),x,y,z)
  return {ctx:elem.getContext('2d'),texture,face}
 }
 const light=new T.PointLight(0xffdfbc,1,3.5)
 light.position.set(-.578,.287,.055);cabin.add(light)
 const wash=new T.PointLight(0xb1ddff,1.56,2.88)
 wash.position.set(.859,.036,-.535);cabin.add(wash)
 const redLight=new T.PointLight(0xff6b30,0,3.51)
 redLight.position.set(0,.56,-1.725);cabin.add(redLight)
 const labels=[],needles=[]
 // Lower sealed bulkhead and steeply angled footwell trim.
 box(0x303336,0,-1.509,-1.647,3.78,1.098,.147)
 box(iron,0,-1.572,-1.448,2.47,.642,.175)
 for(let j=-5;j<=5;j++){
  const x=j*.211
  box(ink,x,-1.477,-1.336,.199,.35,.05)
  for(let k=0;k<8;k++)box(k%3?metal:iron,x,-1.357-k*.03,-1.303,.16,.013,.018)
  for(let u of sides)disc(ash,x+.079*u,-1.626,-1.302,.009,.027,pi/2)
 }
 for(let s of sides){
  box(ash,s*1.237,-1.246,-1.348,.059,.648,.149)
  box(iron,s*.681,-1.282,-1.345,.891,.028,.145)
  for(let j=0;j<8;j++){
   box(iron,s*(1.372+j*.056),-1.278,-1.43,.04,.754,.241)
  }
 }
 box(ink,0,-.744,-1.361,1.991,.598,.383)
 box(iron,0,-.726,-1.165,1.913,.573,.032)
 // Scuffed edge guards, ventilation grilles and warning paint.
 for(const s of sides){
  box(0x747776,s*.506,-.43,-1.338,.959,.033,.351)
  box(0x94938b,s*.506,-.412,-1.213,.919,.011,.061)
  box(ink,s*.506,-.411,-1.36,.836,.013,.161)
  for(let k=0;k<37;k++)box(0x606361,s*(.114+k*.022),-.401,-1.36,.006,.009,.148)
  for(let k=0;k<8;k++)disc(iron,s*(.109+k*.119),-.405,-1.214,.008,.006)
  for(let k=0;k<4;k++)box(k%2?0xd3ae69:ink,s*(.898+k*.019),-.443,-1.126,.015,.013,.007,0,0,-.417)
 }
 for(let s of sides){
  box(ash,0,-.732+s*.292,-1.154,1.943,.016,.036)
  box(metal,s*.948,-.742,-1.153,.028,.583,.044)
  for(let j=0;j<16;j++)box(iron,s*(.248+j*.042),-.449,-1.237,.029,.052,.117)
  for(let j=0;j<9;j++){
   const x=s*(.242+j*.081)
   box(ink,x,-.888,-1.127,.072,.12,.067)
   const index=s<0?8-j:j+9
   const [f,v,code]=presets[index],key=group(deck,x,-.912,-1.088)
   key.name='Preset '+index
   keys[index]={key,time:0}
   const paint=f<0?0x9d321d:[0x514f4b,0x2f424d,0x554031,0x31434f,0x604c3b,0x49332a][f]
   mesh(key,cushion,new T.MeshStandardMaterial({map:tex.metal,roughness:.5,color:paint})).scale.set(.061,.066,.044)
   const cap=surface(key,.051,.035,0,0,.023,126,80)
   cap.ctx.fillStyle=f<0?'#642415':'#171b1d';cap.ctx.fillRect(0,0,126,80)
   cap.ctx.font='bold 61px monospace';cap.ctx.textAlign='center';cap.ctx.fillStyle='#fff2d8';cap.ctx.fillText(code,63,62,114)
   keyLight[index]=mesh(deck,new T.BoxGeometry(.038,.012,.014),new T.MeshBasicMaterial(),x,-.858,-1.087)
   region(index+8,.078,.129,x,-.904,-1.057)
   disc(ink,x,-.99,-1.108,.027,.062,pi/2)
   disc(ash,x,-.99,-1.067,.021,.025,pi/2)
  }
  // Auxiliary instruments on the sloping outboard shelves.
  const shelf=group(deck,s*1.141,-.712,-1.273);shelf.rotation.y=-s*.347
  local(s*1.141,-.712,-1.273,-s*.347,()=>{
   box(iron,0,0,0,.409,.534,.316)
   box(ink,0,0,.169,.373,.497,.036)
   for(let j=0;j<2;j++){
    let x=(j-.5)*.17
    const needle=group(shelf,x,.141,.225)
    needle.name='Needle '+needles.length;needles.push(needle)
    mesh(needle,new T.BoxGeometry(.004,.054,.003),new T.MeshBasicMaterial({color:j?0x9febff:0xffb765}),0,.018,0)
    disc(ash,x,.141,.227,.008,.016,pi/2)
    ring(x,.141,.206,.071,.011,ash,0)
    disc(ink,x,.141,.205,.064,.019,pi/2)
    for(let k=-5;k<=5;k++)local(x,.141,0,0,()=>box(lamp,0,.049,.221,.003,.009,.003,0,0,0,true),0,k*.407)
    for(let k=0;k<3;k++){
     disc(ash,x,-.103-k*.045,.209,.016,.044,pi/2)
     box(k===1?0xff643e:0x739cbd,x+.05,-.103-k*.045,.204,.019,.026,.016,0,0,0,true)
    }
   }
   for(let j=0;j<7;j++){
    box(0x38352e,(j-3)*.041,.007,.199,.036,.045,.034)
    box(j%3?lamp:0x54a8ea,(j-3)*.041,.007,.219,.026,.036,.011,0,0,0,true)
   }
  })
  for(let i=0;i<4;i++){
   const id=s<0?3-i:4+i,x=s*(.309+i*.178),y=-.637
   const rotary=[0,1,3,4].includes(id),color=id===5?0xe76534:id===3?0xc9ae79:0xc1bcb1
   box(ink,x,y,-1.136,.17,.349,.042)
   box(id%3?0x404042:0x464746,x,y,-1.113,.155,.334,.019)
   for(let a of sides)for(let b of sides){
    disc(edge,x+a*.064,y+b*.152,-1.096,.008,.013,pi/2)
    box(iron,x+a*.064,y+b*.152,-1.089,.011,.002,.002,0,0,a*.66)
   }
   const label=surface(deck,.145,.088,x,-.538,-1.095,304,180)
   labels[id]=label
   const pivot=group(deck,x,-.676,-1.085);pivot.name='Control '+id
   let build
   if(rotary){
    disc(iron,x,-.676,-1.101,.066,.02,pi/2)
    for(let j=-5;j<=5;j++)local(x,-.676,0,0,()=>box(lamp,0,.058,-1.084,.002,.009,.003),0,j*.426)
    build=()=>{
    disc(ash,0,0,.029,.048,.058,pi/2)
    disc(ink,0,0,.057,.039,.017,pi/2)
    for(let j=0;j<18;j++)local(0,0,0,0,()=>box(metal,0,.047,.032,.009,.007,.047),0,j*pi/9)
    box(color,0,.019,.067,.008,.036,.003,0,0,0,true)
    }
   }else{
    box(ink,x,-.676,-1.093,.077,.14,.028)
    disc(ash,x,-.676,-1.075,.034,.031,pi/2)
    for(let a of sides){
     line(ash,[x+a*.056,-.738,-1.097],[x+a*.056,-.72,-1.037],.006)
     line(ash,[x+a*.056,-.72,-1.037],[x+a*.056,-.634,-1.037],.006)
     line(ash,[x+a*.056,-.634,-1.037],[x+a*.056,-.615,-1.097],.006)
    }
    build=()=>{
    disc(ash,0,0,.048,.013,.1,pi/2)
    add(cushion,color,0,0,.093,.061,.029,.052)
    box(ink,0,0,.12,.026,.006,.003)
    }
   }
   const indicator=mesh(deck,new T.BoxGeometry(.076,.012,.014),new T.MeshBasicMaterial(),x,-.776,-1.092)
   nodes[id]={build,pivot,indicator,rotary,from:0,to:0,age:1}
   region(id,.174,.352,x,-.637,-1.033)
  }
 }
 // Lower utility strip. Each spring cap and pilot lamp is independently animated.
 const utility=[],utilityText=['风机','导灯','舱门','警报','小车','投影','电台','照明','天线','航灯','货箱','灯检']
 let readUtility=()=>0,pressUtility=()=>{},testTime=0
 box(metal,0,-1.129,-1.163,1.977,.204,.135)
 box(ink,0,-1.126,-1.087,1.924,.172,.028)
 for(let s of sides)for(let k of sides)disc(ash,s*.974,-1.128+k*.083,-1.087,.009,.015,pi/2)
 for(let j=0;j<12;j++){
  const x=(j-5.5)*.157
  box(0x474d4c,x,-1.128,-1.061,.147,.149,.032)
  box(ink,x,-1.147,-1.037,.136,.094,.029)
  const pivot=group(deck,x,-1.147,-1.022)
  pivot.name='Utility '+j
  const backing=mesh(pivot,cushion,new T.MeshStandardMaterial({color:j===3?0xfc673b:0x898a82,map:tex.metal,roughness:.369}))
  backing.scale.set(.12,.087,.05)
  const text=surface(pivot,.104,.068,0,0,.026,220,136)
  const refresh=()=>{
   const ctx=text.ctx
   ctx.fillStyle=j===3?'#872e13':j===11?'#724c1e':'#1e262b';ctx.fillRect(0,0,220,136)
   ctx.textAlign='center';ctx.fillStyle='#fff2ce';ctx.font='bold 74px sans-serif';ctx.fillText(tr(utilityText[j]),110,97,210)
   text.texture.needsUpdate=true
  }
  refresh()
  const led=mesh(deck,new T.BoxGeometry(.075,.015,.012),new T.MeshBasicMaterial(),x,-1.074,-1.04)
  region(26+j,.152,.154,x,-1.129,-.992)
  utility.push({pivot,led,t:0,refresh})
 }
 function connect(read,press){
  readUtility=read;pressUtility=press
  for(const [n,u] of utility.entries())lightUtility(n,u)
 }
 function lightUtility(n,u){
  const v=readUtility(n)
  u.led.material.color.setHex(testTime>0?0xffedb3:u.t>0?0xffffff:!v?0x334041:n===3?0xff4c21:v===2?0xffb449:0x64dfff)
 }
 // Central display and recessed glass. Bezel fasteners remain visible at 1:1 zoom.
 box(iron,0,-.64,-1.108,.427,.397,.127)
 box(ink,0,-.64,-1.039,.402,.358,.021)
 for(let s of sides)for(let a of sides)disc(ash,s*.191,-.639+.164*a,-1.019,.006,.016,pi/2)
 const radar=surface(deck,.369,.31,0,-.634,-1.021,512,430)
 const ticker=surface(deck,.375,.112,0,-.932,-1.118,564,168)
 bake(deck)
 function label(id,initial=false){
  const i=state[id],node=nodes[id]
  node.from=node.pivot.rotation[node.rotary?'z':'x'];node.to=node.rotary?(1-i)*1.27:(i?-.66:.66);node.age=initial?1:0
  const color=i?'#a2ebff':'#ffc16c'
  node.indicator.material.color.set(color)
  paintLabel(id,color)
 }
 function paintLabel(id,color=state[id]?'#a2ebff':'#ffc16c'){
  const [name,title,states]=controlData[id],i=state[id]
  const {ctx:c,texture}=labels[id]
  c.fillStyle='#111516';c.fillRect(0,0,304,180);c.textAlign='center'
  c.font='bold 33px monospace';c.fillStyle='#b6aca0';c.fillText('0'+(id+1)+'  '+name,152,37)
  c.fillStyle='#fff3d9';c.font='bold 45px sans-serif';c.fillText(tr(title),152,96,277)
  c.fillStyle=color;c.font='bold 48px sans-serif';c.fillText(tr(states[i]),152,157,277)
  texture.needsUpdate=true
 }
 for(let i=0;i<8;i++){label(i,true);nodes[i].build();bake(nodes[i].pivot)}
 // Yoke, leather gauntlets, pressure cuffs, cloth and articulated fingers.
 const yoke=group(cabin,0,-.46,-.694),caps=[]
 const stem=group(yoke),gloves=group(yoke),thumbs=[],handles=[],hands=[]
 const chassis=group(yoke)
 // Layered hub, castellated shaft and fittings. The display rides on the column.
 for(let j=0;j<8;j++)disc(j%2?iron:metal,0,0,-.109-j*.023,.064+j*.001,.016,pi/2)
 for(const s of sides){
  for(let i=0;i<3;i++)line(i===2?0x935533:ink,[s*.052,-.018+i*.012,.016],[s*.189,.019+i*.012,.062],.004)
  for(let i=0;i<4;i++){
   const x=.078+i*.031,y=(x-.042)*.224
   local(s*x,y,.27*(x-.042),0,()=>{
    disc(i===1?0xb08448:ash,0,0,0,.026,.008,0,0,1.57)
    disc(ink,0,0,0,.027,.003,0,0,1.57)
   },0,s*.215)
  }
  box(ash,.159*s,.031,.039,.021,.066,.044,0,0,s*.208)
  disc(iron,.159*s,.031,.062,.011,.016,pi/2)
  disc(edge,.159*s,.031,.073,.007,.006,pi/2)
  box(ink,.159*s,.031,.0765,.01,.002,.001,0,0,s*.69)
 }
 local(0,.004,.049,0,()=>{
  add(cushion,0x393b3c,0,0,0,.163,.106,.039)
  box(0x968f7a,0,0,.02,.147,.087,.006)
  box(ink,0,0,.025,.141,.081,.007)
  for(const i of sides)for(const j of sides){
   disc(ash,i*.065,j*.034,.029,.0046,.005,pi/2)
   box(iron,i*.065,j*.034,.032,.006,.001,.001,0,0,i*j*.67)
  }
 },-.383)
 bake(chassis)
 const gauge=surface(yoke,.118,.064,0,.016,.078,352,190)
 gauge.face.rotation.x=-.383
 let squeeze=0
 function liveDial(h,v,heat,locked,kick,station){
  const c=gauge.ctx
  c.fillStyle='#061316';c.fillRect(0,0,352,190)
  c.fillStyle=locked?'#f34d2a':kick>.22?'#ffb674':'#91e9ee';c.font='bold 38px monospace'
  c.fillText(locked?'COOL':station?'GNR':'NAV',14,54)
  c.font='bold 34px monospace';c.fillStyle='#eed3a3';c.fillText(state[5]?'3X':'RPT',254,54)
  c.strokeStyle='#63827e';c.lineWidth=3
  for(let r of [25,60]){c.beginPath();c.arc(176,80,r,0,6.29);c.stroke()}
  c.strokeRect(112,79,128,2);c.strokeRect(175,14,2,130)
  c.fillStyle='#a4ffff';c.fillRect(168+h*41,72-v*41,16,16)
  for(let j=0;j<18;j++){c.fillStyle=locked?'#ff4c2e':heat*18>j?(j>13?'#ff6945':'#ecb56a'):'#284043';c.fillRect(16+j*18,157,14,19)}
  gauge.texture.needsUpdate=true
 }
 box(iron,0,-.026,-.065,.141,.12,.207)
 disc(iron,0,0,-.237,.053,.449,pi/2)
 disc(ash,0,0,-.031,.062,.053,pi/2)
 disc(0x292a2b,0,0,.009,.049,.043,pi/2)
 for(let i=-2;i<=2;i++)box(i?ash:0xe0ab55,0,i*.009,.034,.059-.004*i*i,.003,.003)
 for(let s of sides){
  line(metal,[.042*s,0,0],[.214*s,.039,.047],.022)
  line(iron,[.042*s,-.027,0],[.216*s,.016,.049],.017)
  const px=s*.208
  bake(stem)
  const handle=group(yoke),hand=group(gloves)
  handles.push(handle);hands.push(hand)
  const cap=group(handle,px,.062,.048);cap.rotation.set(-.141,0,s*.093,'YXZ')
  caps.push(mesh(cap,new T.CylinderGeometry(.022,.022,.016,32),new T.MeshStandardMaterial({color:0xe5401b,roughness:.33}),0,.1,0))
  local(px,.062,.048,0,()=>{
   disc(ink,0,0,0,.026,.173)
   for(let j=-5;j<=5;j++)disc(j%2?iron:0x181519,0,.013*j,0,.028,.006)
   disc(ash,0,.089,0,.028,.017)
   disc(iron,0,.095,0,.024,.006)
   for(let j=0;j<16;j++){
    const a=j*pi/8
    box(0x605d5b,.028*Math.sin(a),.088,.028*Math.cos(a),.002,.011,.002)
   }

   bake(handle)
   add(ball,0x342f2c,s*.024,-.022,.036,.052,.076,.041)
   add(cushion,0x574b43,s*.032,-.029,.064,.063,.082,.026)
   for(let i=0;i<4;i++){
    let h=.027-i*.024,w=.0125-i*.00063
    add(ball,0x493f38,-s*.015,h,.024,.039,w,.018)
    add(ball,0x292421,-s*.036,h,.004,.017,w,.027)
    box(0x938274,-s*.004,h+.007,.039,.026,.002,.004)
   }
   // Thumb joints live separately from the four curled fingers.
   for(let k=0;k<4;k++){
    add(cushion,k===1?0x746257:0x69594a,s*.038,.022-k*.023,.062,.034,.019,.024,0,-s*.21,s*.066)
    box(0x2b221f,s*.039,.021-k*.023,.075,.021,.002,.002)
   }
   for(let j=0;j<12;j++)box(0xc3aa84,s*.05,-.059+j*.007,.078,.0016,.003,.001)
   add(ball,0x55453b,s*.004,.027,.047,.03,.033,.021)
   for(let i=0;i<3;i++)box(0x2a2726,s*(.019+i*.014),-.026,.078,.003,.049,.002)
   local(s*.049,-.094,.065,0,()=>{
    disc(0x211f20,0,0,0,.061,.078)
    for(let a of [-.031,.032])disc(ash,0,a,0,.062,.008)
    for(let i=0;i<16;i++)local(0,0,0,i*pi/8,()=>{
     box(0x726357,0,0,.061,.017,.043,.006)
     disc(0xa4947a,0,.011,.066,.003,.004,pi/2)
    })
    for(let i=0;i<2;i++)disc(0x363234,0,-.017-i*.009,0,.064,.003)
    disc(0xa64d24,0,-.146,0,.081,.227)
    for(let j=0;j<6;j++)disc(j===2?0xc6b49b:0x893c1b,0,-.049-j*.019,0,.084,.009)
   },-.61,s*.484)
   bake(hand)
  },-.141,s*.093)
  const knuckle=group(hand,px+s*.015,.062,.048)
  knuckle.rotation.copy(cap.rotation)
  const thumb=group(knuckle,-s*.007,.027,.045);thumbs.push(thumb)
  add(ball,0x503e34,-s*.006,.028,-.002,.022,.044,.02,-.205,0,s*.16)
  add(ball,0x665447,-s*.011,.067,-.018,.02,.033,.019,-.642,0,-s*.1)
  add(ball,0x372e2b,-s*.004,.091,-.041,.019,.016,.023,-.34,0,-s*.24)
  add(cushion,0x81705d,-s*.013,.072,-.001,.024,.029,.009,-.51)
  for(let j=0;j<3;j++)box(0x281e18,-s*.012,.042+j*.005,.013-j*.001,.027,.002,.004,-.231)
  bake(thumb)
 }

 const ray=new T.Raycaster(),inverse=new T.Matrix4()
 function pick(camera,nx,ny){
  ray.setFromCamera({x:nx,y:ny},camera)
  // Intersect the full rectangular face rather than a tessellated proxy.
  // Points exactly on the diagonal must have the same response as the rest.
  const {origin,direction}=ray.ray.applyMatrix4(inverse.copy(deck.matrixWorld).invert())
  for(const {position:p,userData:u} of targets){
   const t=(p.z-origin.z)/direction.z
   if(t>0 && Math.abs(origin.x+t*direction.x-p.x)<=u.w/2 &&
     Math.abs(origin.y+t*direction.y-p.y)<=u.h/2)return u.control
  }
  return -1
 }
 // Select using projected positions so rolled grips stay under the pointer.
 function gripAt(camera,x,y,station){
  if(!yoke.visible)return null
  const q=new T.Vector3()
  const project=(a,b,c)=>q.set(a,b,c).applyMatrix4(yoke.matrixWorld).project(camera).clone()
  const distance=p=>Math.hypot((x-p.x)*camera.aspect,y-p.y)
  for(let i=0;i<2;i++){
   const s=sides[i],matrix=handles[i].matrixWorld
   const cap=q.set(.203*s,.17,.043).applyMatrix4(matrix).project(camera).clone()
   const grip=q.set(.214*s,.052,.072).applyMatrix4(matrix).project(camera).clone()
   const k=Math.hypot((cap.x-grip.x)*camera.aspect,cap.y-grip.y)
   const onCap=distance(cap)<Math.max(.056,k*.45)
   if(station&&onCap)return 'cap'
   if(onCap||distance(grip)<Math.max(.09,k*.96))return station?'grip':i===0?'left':'right'
  }
  return distance(project(0,0,.06))<.161?'grip':null
 }
 function cycle(id){
  if(id>=26){
   utility[id-26].t=.22
   if(id===37)testTime=1.45
   else pressUtility(id-26)
   return brief(id)
  }
  if(id<8){
   state[id]=(state[id]+1)%controlData[id][2].length;label(id)
  }else{
   const [f,v]=presets[id-8];keys[id-8].time=.226
   if(f<0){
    for(let n=v*4;n<v*4+4;n++){state[n]=controlData[n][4];label(n)}
   }else{state[f]=v;label(f)}
  }
  return brief(id)
 }
 function animate(dt,h,v,roll,kick,flash,focus,press,heat,locked,station,pads){
  for(let i=0;i<2;i++){
   const handle=handles[i],hand=hands[i]
   const x=station||!pads?0:i?pads.x:pads.yaw,y=station||!pads?0:i?pads.y:pads.thrust
   // Hinge at the central spindle and carry the fingers with each grip.
   const bend=new T.Quaternion().setFromEuler(new T.Euler(-.15*y,sides[i]*y*.228,-.14*x))
   handle.quaternion.slerp(bend,station?1:1-Math.exp(-dt*18))
   handle.position.x=station?0:handle.position.x+(.021*x-handle.position.x)*(1-Math.exp(-dt*18))
   hand.position.copy(handle.position);hand.quaternion.copy(handle.quaternion)
  }
  light.intensity=[.36,2.43,4.37][state[0]]
  wash.intensity=[.26,1.37,2.56][state[0]]
  light.color.setHex(state[0]?0xffe1bc:0xff6845)
  redLight.intensity=flash*8+kick*1.46
  squeeze+=(Number(!!press)-squeeze)*(1-Math.exp(-dt*(press?45:18)))
  const travel=Math.max(squeeze,kick*.93)
  thumbs.forEach((thumb,i)=>{
   const t=station||i===1?travel:0
   thumb.rotation.x=-.194*t+.1-kick*.031
   thumb.rotation.z=sides[i]*(.23*t-.157)
   const cap=caps[i]
   cap.position.y=.106-t*.009
   if(!station&&i===0){
    cap.material.color.setHex(0x4596c7)
    cap.material.emissive.setRGB(.01,.14,.2+.56*Math.abs(pads?.thrust??0))
   }else{
    cap.material.color.setHex(0xe5401b)
    cap.material.emissive.setRGB(.149+kick*.885,.014+kick*.084,.003+kick*.011)
   }
  })
  yoke.visible=!focus
  if(!focus)liveDial(h,v,heat,locked,kick,station)
  yoke.rotation.z=-h*(station?.31:.43)+roll*.094
  yoke.rotation.y=-h*(station?.144:.051)
  yoke.rotation.x=v*.239+kick*.036
  yoke.position.y=-.46+v*.039+kick*.007;yoke.position.z=-.694+v*.065+kick*.016
  testTime=Math.max(0,testTime-dt)
  utility.forEach((u,n)=>{
   u.pivot.position.z=-1.022-.019*Math.min(1,u.t*12)
   lightUtility(n,u)
   u.t=Math.max(0,u.t-dt)
  })
  keys.forEach((o,i)=>{
   const [f,v]=presets[i]
   o.key.position.z=-1.088-.024*Math.min(1,o.time*12)
   keyLight[i].material.color.setHex(testTime>0?0xffedb3:o.time>0?0xfff4cf:f<0?0xfc6234:state[f]===v?(f%2?0xf8b55c:0x61e1ff):0x3e4747)
   o.time=Math.max(0,o.time-dt)
  })
  for(const [j,n] of nodes.entries()){
   n.indicator.material.color.setHex(testTime>0?0xffedb3:state[j]?0xa2ebff:0xffc16c)
   n.age=Math.min(1,n.age+dt*7.4)
   let t=n.age*(2-n.age)
   n.pivot.rotation[n.rotary?'z':'x']=n.from+(n.to-n.from)*t
  }
 }
 function screens({contacts,speed,hp,boost,heat,wave,kills,clock,roll,offline,locked}){
  const readings=[Math.min(1,Math.abs(speed)/120),boost,hp/100,heat]
  needles.forEach((n,i)=>n.rotation.z=1.919-3.838*readings[i])
  const {ctx:c}=radar,range=[200,500,900][state[1]]
  c.fillStyle='#030f12';c.fillRect(0,0,512,430)
  c.lineWidth=2;c.strokeStyle='#25635e';c.font='bold 20px monospace'
  for(let r of [40,80,120,160]){c.beginPath();c.arc(182,215,r,0,pi*2);c.stroke()}
  for(let i=0;i<12;i++){let t=i*pi/6;c.beginPath();c.moveTo(182,215);c.lineTo(182+160*Math.cos(t),215+160*Math.sin(t));c.stroke()}
  c.strokeStyle='#61cdb2';c.lineWidth=3;c.beginPath();c.moveTo(182,215);c.lineTo(182+159*Math.cos(clock*1.7),215+159*Math.sin(clock*1.7));c.stroke()
  c.fillStyle='#a9fff1';c.beginPath();c.moveTo(182,202);c.lineTo(190,225);c.lineTo(174,225);c.fill()
  for(const [x,z] of contacts)if(Math.hypot(x,z)<range){
   c.fillStyle='#ff8253';c.fillRect(175+x*160/range,208-z*160/range,14,14)
  }
  c.fillStyle='#aefce5';c.font='bold 26px monospace';c.fillText(offline?'DOCKED':'SCAN   '+range+' M',22,34)
  let rows=[['VEL',Math.round(speed)],['DEF',Math.round(hp)],['AUX',Math.round(boost*100)],['TMP',Math.round(heat*100)]]
  rows.forEach(([k,n],i)=>{
   c.fillStyle='#91baae';c.fillText(k,363,59+89*i)
   c.fillStyle=i===3&&n>79?'#ff7743':'#b7fff4';c.font='bold 37px monospace';c.fillText(n,363,101+i*89)
   c.font='bold 26px monospace'
  })
  c.fillStyle='#80dabc';c.fillText('WAVE '+String(wave).padStart(2,'0')+'    /    HITS '+kills,20,410)
  radar.texture.needsUpdate=true
  const d=ticker.ctx;d.fillStyle='#0a1019';d.fillRect(0,0,564,168)
  d.font='bold 33px monospace';d.fillStyle='#b1e6ff'
  d.fillText('BANK '+Math.round(-roll*180/pi)+'°',13,40)
  for(let i=0;i<28;i++){
   d.fillStyle=heat*28>i?(i>20?'#ff7354':'#fac371'):'#373536';d.fillRect(16+i*19,66,14,32)
  }
  d.fillStyle='#ffdc9a';d.fillText(locked?'THERMAL HOLD':speed<-.5?'REVERSE':Math.abs(speed)<.5?'STOP':'DRIVE  '+Math.round(speed)+' M/S',13,145)
  ticker.texture.needsUpdate=true
 }
 function idleHelm(parent,x,y,z){
  const copy=group(parent,x,y,z)
  for(const part of yoke.children)if(part!==gloves)copy.add(part.clone())
  return copy
 }
 function relabel(){
  for(let i=0;i<8;i++)paintLabel(i)
  for(const key of utility)key.refresh()
 }
 return {relabel,handles,state,connect,controlData,brief,legend,cycle,pick,screens,animate,yoke,gloves,deck,targets,gripAt,caps,thumbs,idleHelm}
}
