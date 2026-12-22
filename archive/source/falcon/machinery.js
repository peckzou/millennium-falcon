import * as T from 'three'

// Interior mechanisms share the same signed local coordinates as the deck builder.
export function fitDeck({hold,ship,cabinGroups,cabins,gear,dish,group,mesh,disc,box,add,local,bake,line,ring,ball,cushion,label,contact,coords,glowTex,walkable,navigate,tone,allowed}){
 const {sin,cos,PI:pi,abs,min,max,hypot}=Math,delta=pi/8
 const iron=0x363c40,ink=0x151a1f,nickel=0xb6b6ae,brass=0xca9444,sand=0xd7cbb5,orange=0xc46a2d
 const state={fans:1,foot:1,doors:0,alarm:0,cart:0,holo:0,radio:0,light:1,dish:0,beacons:1,lockers:0,gear:0}
 const bayDoors=[],cases=[],stations=[],sidelights=[],hatches=[],traces=[]
 const lamp=(c)=>new T.MeshBasicMaterial({color:c})
 const cap=(g,c,x,y,z,w,h,d)=>{let m=mesh(g,cushion,c,x,y,z);m.scale.set(w,h,d);return m}
 const toward=(v,x,k)=>v+Math.max(-k,Math.min(x-v,k))
 const ray=new T.Raycaster()
 function glow(p,x,y,z,c,size,strength=.45){
  let e=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:strength}))
  e.scale.setScalar(size);e.position.set(x,y,z);p.add(e);return e
 }
 const form=(p,x,y,z,name)=>{let g=group(p,x,y,z);g.name=name;return g}
 // Each pressure door has two counter-sliding sections. Panels stow in the existing jambs.
 for(let i=0;i<16;i++){
  const p=cabinGroups[i],z=-8.14
  const port=form(p,0,0,z,'Bay door '+(i+1))
  const leaf=[],pilot=lamp(0xe09545)
  for(let side of [-1,1]){
   const door=form(port,side*.471,0,0,'Slide')
   box(iron,0,1.345,0,.946,2.462,.084)
   for(const rel of [-1,1]){
    local(0,0,0,rel===1?0:pi,()=>{
     box(0x908a7e,0,1.354,.043,.914,2.35,.023)
     for(let y of [.576,1.584,2.136]){
      box(ink,0,y,.056,.768,.534,.009)
      box(y===1.584?0x676663:0xa29b8d,0,y,.063,.718,.478,.013)
      for(let a of [-1,1])for(let b of [-1,1])disc(nickel,.319*a,y+.203*b,.072,.015,.006,pi/2)
     }
     box(0x252626,0,1.074,.056,.91,.28,.014)
     for(let j=-4;j<=4;j++)box(j%2?0x736f63:brass,j*.096,1.074,.067,.045,.245,.012,0,0,-side*rel*.384)
     box(ink,-side*rel*.434,1.273,.061,.058,2.253,.013)
     for(let j=-2;j<=2;j++)box(iron,0,.609+j*.056,.071,.424,.024,.009)
    })
   }
   bake(door);leaf.push(door)
   for(const rel of [-1,1]){
    const key=form(port,side*1.108,1.295,rel*.176,'Intercom')
    key.rotation.y=rel>0?0:pi
    box(0x323636,0,0,0,.195,.342,.074)
    box(nickel,0,0,.043,.162,.297,.018)
    box(ink,0,.008,.061,.138,.26,.023)
    for(let k=-1;k<=1;k++)box(0x55595a,k*.037,.02,.073,.019,.071,.012)
    cap(key,pilot,0,.093,.078,.104,.035,.023)
    cap(key,pilot,0,-.076,.084,.083,.068,.031)
    bake(key);stations.push({key,i,action:'door'})
   }
  }
  for(let s of [-1,1]){
   const signX=s*.468
   label(leaf[s===1?1:0],'BAY  '+String(i+1).padStart(2,'0'),0,1.61,.08,.624,.152)
   cap(port,pilot,signX,2.493,.192,.498,.022,.026)
  }
  bayDoors.push({i,leaf,pilot,t:0,pin:false,open:false})
  // A narrow line of individually addressable inset deck lamps.
  const track=lamp(0x77d9eb)
  for(const s of [-1,1]){
   for(let j=-3;j<=3;j++)cap(p,track,j*.323,.148,-6.84+s*.789,.225,.009,.042)
  }
  traces.push(track)
 }
 // Hinged inspection lockers in the three cargo holds.
 for(const i of [1,6,15]){
  const c=form(cabinGroups[i],-.28,.93,-cabins[i][3]+.667,'Equipment locker')
  box(iron,0,.049,0,1.235,.105,1.004)
  for(let s of [-1,1]){
   box(0x85745a,s*.582,.312,0,.067,.557,1.01)
   box(0x8d775d,0,.312,s*.475,1.168,.557,.074)
   box(ink,s*.388,.309,.523,.116,.574,.043)
   box(nickel,s*.388,.477,.556,.152,.088,.07)
   box(iron,s*.388,.477,.603,.052,.038,.015)
  }
  label(c,'FREIGHT  /  '+(i===15?'01':i===1?'02':'03'),0,.326,.524,.551,.113)
  for(let n=-3;n<=3;n++){
   const x=n*.146
   disc(n%2?0x7c8784:0x6e5341,x,.398,0,.067,.597,pi/2)
   for(let s of [-1,1])disc(brass,x,.398,.297*s,.071,.063,pi/2)
   disc(0x7ac8e5,x,.398,.337,.047,.012,pi/2,0,0,true)
  }
  bake(c)
  const lid=form(c,0,.59,-.473,'Hinged cover')
  box(0x66533c,0,.047,.47,1.26,.13,1.029)
  for(let s of [-1,1]){
   box(ink,s*.391,.055,.468,.116,.16,1.048)
   box(nickel,s*.391,.05,.987,.141,.125,.075)
   disc(iron,s*.389,0,0,.059,.307,0,0,pi/2)
  }
  box(0x232729,0,-.024,.478,1.105,.028,.851)
  for(let j=-5;j<=5;j++)box(0x49473d,j*.09,-.044,.47,.04,.032,.751)
  box(0xffdda0,0,-.059,.798,.844,.023,.044,0,0,0,true)
  bake(lid)
  const light=lamp(0xffb455)
  cap(c,light,0,.48,.55,.145,.046,.046)
  cases.push({i,lid,light,t:0,open:false})
  stations.push({key:c,i,action:'case'})
 }
 // Docking collars have a motorized index ring and pressure equalization indicators.
 for(const i of [4,12,9]){
  const z=-cabins[i][3]+.596
  const p=form(cabinGroups[i],0,1.47,z,'Pressure check')
  const hub=form(p,0,0,0,'Index collar'),lights=[]
  ring(0,0,0,.856,.046,iron,0)
  for(let k=0;k<12;k++)local(0,0,0,0,()=>{
   box(k%3?nickel:brass,0,.856,.033,.133,.065,.045)
  },0,k*pi/6)
  bake(hub)
  for(let j=0;j<12;j++){
   let a=j*pi/6,c=lamp(0x735a33)
   cap(p,c,.997*sin(a),.997*cos(a),.047,.103,.057,.042).rotation.z=-a
   lights.push(c)
  }
  hatches.push({i,hub,lights,time:-1})
  stations.push({key:p,i,action:'seal'})
 }
 // The freight cradle travels on the port guide, clear of the centre walkway.
 const rail=form(cabinGroups[0],-1.236,0,-10.472,'Freight hoist')
 for(const s of [-1,1]){
  box(ink,-.274,1.577,.37*s,.116,2.924,.101)
  disc(nickel,-.189,1.574,.371*s,.039,2.934)
  line(brass,[-.107,.3,s*.37],[-.107,2.926,s*.37],.016)
 }
 box(iron,-.23,2.97,0,.329,.22,.995)
 bake(rail)
 const cage=form(rail,0,.16,0,'Lift pallet')
 box(0x8d775d,0,.38,0,.593,.62,.847)
 box(iron,0,.055,0,.764,.103,1.021)
 for(const s of [-1,1]){
  box(ink,0,.421,s*.349,.637,.666,.114)
  box(nickel,.331,.506,s*.349,.037,.104,.131)
  line(iron,[-.242,.075,s*.454],[-.242,1.002,s*.454],.052)
  box(brass,.374,.08,s*.294,.038,.081,.236)
 }
 label(cage,'CARGO  /  LIFT',.304,.365,0,.534,.114,pi/2)
 bake(cage)
 const hoistLamp=lamp(0x72eecc)
 cap(cage,hoistLamp,.327,.56,0,.028,.032,.171)
 const freightKey=form(cabinGroups[0],0,1.54,-11.98,'Hoist call')
 box(ink,0,0,0,.735,.456,.156)
 box(0x726d63,0,0,.092,.68,.406,.046)
 box(iron,0,-.064,.124,.475,.127,.038)
 for(let k=-3;k<=3;k++)box(k%2?brass:ink,k*.052,-.063,.144,.035,.089,.022,0,0,-.32)
 label(freightKey,'LIFT   /   01',0,.117,.13,.584,.102)
 cap(freightKey,hoistLamp,0,-.058,.173,.147,.073,.02)
 bake(freightKey)
 stations.push({key:freightKey,i:0,action:'lift'},{key:cage,i:0,action:'lift'})
 const lift={high:false,height:0}
 // Sealed boarding ramp. Runway lights can lead towards or away from the ship.
 const path=[],indicator=lamp(0xe9b15d),ramp={mode:0}
 const pad=form(cabinGroups[5],0,1.377,-cabins[5][3]+.422,'Ramp call')
 box(ink,0,0,0,.799,.475,.132)
 box(0x6a6359,0,0,.08,.726,.432,.056)
 label(pad,'RAMP   /   06',0,.108,.111,.575,.113)
 for(let i=-1;i<=1;i++)cap(pad,indicator,i*.157,-.072,.14,.123,.084,.052)
 bake(pad)
 stations.push({key:pad,i:5,action:'ramp'})
 for(let j=0;j<13;j++){
  const led=lamp(0x719bb7)
  for(const s of [-1,1])cap(cabinGroups[5],led,s*.744,.165,-8.875-j*.211,.071,.017,.157)
  path.push(led)
 }
 // Low, tracked inspection vehicle. Pan head, twin hubs and outriggers move independently.
 const rover=form(hold,-1.85,.141,2.08,'K-7 Service crawler'),chassis=group(rover)
 const visor=lamp(0x86f6ff),hubRoll=[]
 add(cushion,iron,0,.181,0,.347,.24,.398)
 add(cushion,orange,0,.265,0,.388,.13,.434)
 add(cushion,sand,0,.328,0,.323,.076,.405)
 for(let s of [-1,1]){
  box(ink,0,.195,s*.216,.283,.112,.039)
  for(let j=-3;j<=3;j++)box(nickel,j*.033,.184,s*.244,.012,.068,.024)
  box(ink,s*.173,.342,.037,.044,.032,.261)
  box(iron,s*.151,.295,.22,.019,.077,.031)
  disc(ink,s*.134,.402,-.124,.029,.176)
  disc(nickel,s*.134,.47,-.124,.017,.166)
  disc(brass,s*.134,.544,-.124,.031,.028)
  line(iron,[s*.133,.356,.13],[s*.133,.469,-.131],.021)
  for(let j=-3;j<=3;j++)box(ink,s*.2,.267,j*.042,.02,.082,.013)
  for(let end of [-1,1]){
   const wheel=group(rover,s*.188,.109,end*.131)
   hubRoll.push(wheel)
  }
 }
 disc(ink,0,.413,-.035,.092,.115)
 for(let n=-2;n<=2;n++)disc(nickel,0,.411+.022*n,-.035,.097,.007)
 disc(iron,-.133,.498,.148,.022,.322)
 disc(orange,-.133,.688,.148,.019,.061)
 bake(chassis)
 for(const wheel of hubRoll){
  disc(ink,0,0,0,.102,.119,0,0,pi/2)
  for(let k=0;k<13;k++)local(0,0,0,0,()=>box(iron,0,.099,0,.13,.019,.023),k*pi/6.5)
  disc(nickel,0,0,0,.067,.132,0,0,pi/2)
  disc(0x9a5729,0,0,0,.041,.145,0,0,pi/2)
  box(iron,0,0,0,.154,.017,.051)
  bake(wheel)
 }
 const head=form(chassis,0,.555,-.062,'Optic')
 add(cushion,sand,0,0,0,.408,.193,.269)
 add(cushion,ink,0,.004,-.103,.387,.159,.102)
 for(const s of [-1,1]){
  disc(iron,s*.19,0,0,.075,.055,0,0,pi/2)
  disc(orange,s*.221,0,0,.051,.026,0,0,pi/2)
  disc(nickel,s*.092,0,-.157,.059,.031,pi/2)
  disc(ink,s*.092,0,-.175,.049,.013,pi/2)
  cap(head,visor,s*.092,0,-.191,.075,.036,.016)
  glow(head,s*.092,0,-.207,0x43e6ff,.201,.34)
  box(ink,s*.145,.101,.002,.054,.017,.111)
 }
 for(let n=-2;n<=2;n++)box(iron,n*.043,.098,0,.02,.012,.131)
 bake(head)
 label(chassis,'K  07',0,.273,.226,.24,.059)
 label(chassis,'K  07',0,.273,-.226,.24,.059,pi)
 contact(rover,0,0,.726,.75,.009)
 const beacon=glow(chassis,-.133,.714,.148,0xff953d,.19,.7)
 const rounds=[[-2.37,2.917],[.23,4.04],...Array.from({length:17},(_,j)=>coords(j+8,6.84)),[0,3.41],[-1.85,2.08]]
 let step=0,waypoints=[],wait=5.8,replan=0,greet=0,lastFocus=false,lastGoal=[100,100]
 function order(n){
  state.cart=n;waypoints=[];replan=0;greet=.65;wait=0;lastGoal=[100,100]
  if(!n){
   let best=Infinity
   rounds.forEach(([x,z],j)=>{const d=hypot(x-rover.position.x,z-rover.position.z);if(d<best){step=j;best=d}})
  }
  tone(576,953,.113,.042);tone(1120,725,.22,.022)
 }
 function moveBot(dt,time,crew){
  wait=max(0,wait-dt);replan-=dt;greet=max(0,greet-dt)
  const p=rover.position,from=[p.x,p.z],dist=hypot(crew.x-p.x,crew.z-p.z)
  if(state.cart===0&&wait<=0&&!waypoints.length){
   const goal=rounds[step]
   waypoints=navigate(from,goal);step=(step+1)%rounds.length
   if(!waypoints.length)wait=.85
  }
  if(state.cart===1&&replan<=0){
   if(dist<1.1&&walkable(from,[crew.x,crew.z],0))waypoints=[]
   else if(!waypoints.length||hypot(crew.x-lastGoal[0],crew.z-lastGoal[1])>.87){
    lastGoal=[crew.x,crew.z]
    waypoints=navigate(from,lastGoal)
   }
   replan=.46
  }
  if(waypoints.length){
   const [x,z]=waypoints[0],d=hypot(x-p.x,z-p.z),yaw=Math.atan2(p.x-x,p.z-z)
   const turn=yaw-rover.rotation.y,err=Math.atan2(sin(turn),cos(turn))
   rover.rotation.y+=Math.max(-dt*5,min(dt*5,err))
   let travel=min(d,dt*(state.cart===1?2.653:1.163)*max(.1,cos(err)))
   if(state.cart===1&&waypoints.length===1)travel=min(travel,max(0,dist-.978))
   if(travel>0){
    let nx=p.x+(x-p.x)*travel/d,nz=p.z+(z-p.z)*travel/d
    if(allowed(nx,nz)){p.x=nx;p.z=nz;for(const q of hubRoll)q.rotation.x-=travel/.11}
    else waypoints=[]
   }
   if(d<.008||d<=travel+.0001){
    waypoints.shift()
    if(!waypoints.length&&state.cart===0)wait=step===0?5:step%4===0?1.46:.18
   }
  }
  const attention=dist<2.54
  if(attention&&!lastFocus){greet=.7;tone(462,613,.126,.016)}
  lastFocus=attention
  const yaw=Math.atan2(p.x-crew.x,p.z-crew.z)-rover.rotation.y
  head.rotation.y=toward(head.rotation.y,attention?Math.atan2(sin(yaw),cos(yaw)):.39*sin(time*1.219),dt*4.71)
  head.rotation.x=.071*sin(time*1.518)+(attention?.325:0)+.168*sin(greet*13)
  head.rotation.z=attention?.084*sin(time*1.69):0
  chassis.position.y=.005*sin(time*(waypoints.length?18:2))
  visor.color.setHex(state.cart===1?0x70ffbe:state.cart===2?0xffa650:0x86f6ff)
  beacon.material.opacity=.86*(.57+.43*cos(time*6))
 }
 const wing=group(ship)
 wing.name='Running lights'
 for(let s of [-1,1])for(const [x,y,z] of [[4.49,1.067,-19.52],[12.408,.882,3.4],[8.575,1.072,9.598]]){
  const color=s<0?0xf73b1b:0x51ffe2
  const jewel=mesh(wing,ball,lamp(color),x*s,y,z)
  jewel.scale.set(.085,.081,.081)
  const glowLight=glow(wing,x*s,y+.13,z,color,1.056)
  sidelights.push({jewel,glowLight,s})
  disc(iron,x*s,y-.079,z,.137,.098)
 }
 bake(wing)
 let boom=0,base=0,legs=0,spin=0
 function outside(dt,time,mode){
  const prev=legs
  legs=toward(legs,mode==='model'&&state.gear?1:0,dt*.857)
  gear.scale.y=.074+.926*legs*legs*(3-2*legs)
  gear.position.y=-1.743*(1-gear.scale.y)
  gear.visible=mode==='model'&&legs>.01
  const old=boom
  if(state.dish)base+=dt*.686
  boom=toward(boom,state.dish?sin(base)*1.208:0,dt*.92)
  dish.rotation.y=-.48+boom
  for(const {jewel,glowLight,s} of sidelights){
   jewel.visible=glowLight.visible=!!state.beacons
   const pulse=Math.pow(.5+.5*sin(time*3.25+s*.39),8)
   glowLight.material.opacity=.125+pulse*.798
   jewel.material.color.setHex(state.alarm?0xf44c1e:s<0?0xf73b1b:0x51ffe2)
   glowLight.material.color.copy(jewel.material.color)
  }
  return {motion:old!==boom||prev!==legs,lamps:!!state.beacons}
 }
 function lock(n,open){
  const c=cases.find(b=>b.i===n);c.open=open??!c.open
  state.lockers=cases.every(b=>b.open)?1:cases.some(b=>b.open)?2:0
  return c.open?'货箱已解锁':'货箱已合拢'
 }
 function pressure(n){
  const h=hatches.find(h=>h.i===n)
  h.time=0;tone(272,856,.326,.043);return '气密自检进行中'
 }
 function pin(n){
  const door=bayDoors[n];door.pin=!door.pin
  tone(337,736,.091,.034)
  return cabins[n][0]+(door.pin?' · 保持开启':state.doors?' · 全船常开中':' · 恢复感应')
 }
 function cycle(action,n){
  if(action==='door')return pin(n)
  if(action==='case')return lock(n)
  if(action==='seal')return pressure(n)
  if(action==='lift'){
   lift.high=!lift.high;tone(lift.high?63:172,lift.high?172:63,1.875,.032,'triangle')
   return lift.high?'货梯上行':'货梯下行'
  }
  if(action==='ramp'){
   ramp.mode=(ramp.mode+1)%3
   return ['登船引导已关闭','登船方向 · 跟随蓝灯','离船方向 · 跟随琥珀灯'][ramp.mode]
  }
  if(action==='cart'){order((state.cart+1)%3);return ['机务车开始巡逻','机务车正在跟随','机务车原地待命'][state.cart]}
 }
 function hit(camera,x,y,crew){
  ray.setFromCamera({x,y},camera)
  const [i,d]=sector(crew.x,crew.z)
  let best=null,range=6
  function check(key,action,n){
   const hit=ray.intersectObject(key,true)[0]
   if(hit&&hit.distance<range){range=hit.distance;best=[action,n]}
  }
  if(d>5.08)for(const station of stations)if(station.i===i&&(station.action==='door'||d>8.14))check(station.key,station.action,i)
  if(crew.distanceTo(rover.position)<3.5&&walkable([crew.x,crew.z],[rover.position.x,rover.position.z],0))check(rover,'cart',0)
  return best
 }
 function sector(x,z){
  let i=(Math.round(Math.atan2(x,-z)/delta)+16)%16
  return [i,x*sin(i*delta)-z*cos(i*delta)]
 }
 function deck(dt,time,crew,camera,offDeck,feedback){
  if(!offDeck)moveBot(dt,time,crew)
  const previous=lift.height
  lift.height=toward(lift.height,Number(lift.high),dt*.551)
  cage.position.y=.16+1.787*lift.height**2*(3-2*lift.height)
  hoistLamp.color.setHex(previous!==lift.height?0xffae4a:0x72eecc)
  indicator.color.setHex([0x697877,0x85d4ff,0xffb652][ramp.mode])
  path.forEach((c,i)=>{
   c.color.copy(indicator.color).multiplyScalar(ramp.mode===0?.211:.16+.96*Math.pow(.5+.5*cos(time*5.43+i*(ramp.mode===1?1:-1)*.788),3))
  })
  spin+=dt*[.36,1,2.9][state.fans]
  for(const d of bayDoors){
   const angle=d.i*delta
   function near(p,range,side){
    const dist=p.x*sin(angle)-p.z*cos(angle),offset=p.x*cos(angle)+p.z*sin(angle)
    return abs(dist-8.14)<range&&abs(offset)<side
   }
   let open=!!state.doors||d.pin||(!offDeck&&(near(crew,1.826,1.128)||near(rover.position,1.649,.86)||near(camera,1.072,1.09)))
   if(d.open!==open){
    if(!offDeck&&near(crew,2.45,2.19))tone(open?121:274,open?372:107,.38,.025,'triangle')
    d.open=open
   }
   const prev=d.t
   d.t=toward(d.t,open?1:0,dt*(open?2.985:1.722))
   if(d.t!==prev){
    const u=d.t*d.t*(3-2*d.t)
    for(let k=0;k<2;k++){
     d.leaf[k].position.x=(2*k-1)*(.471+.823*u)
     d.leaf[k].scale.x=1-.425*u
     d.leaf[k].visible=u<.999
    }
    if(!d.t&&near(crew,3.5,1.412))tone(148,51,.13,.028)
   }
   d.pilot.color.setHex(d.pin?0x9dd8ff:d.t===1?0x79eeaa:d.t===0?0xe0984b:0xffca60)
   const amp=state.foot===0?0:state.foot===2?.87:.129+.9*Math.pow(.5+.5*cos(time*3.497-d.i*pi*.375),4)
   traces[d.i].color.setHex(state.alarm?0xff5c32:0x77e8ff).multiplyScalar(state.alarm?.6+.39*sin(time*4):amp)
  }
  for(const c of cases){
   c.t=toward(c.t,Number(c.open),dt*1.08)
   c.lid.rotation.x=-1.741*c.t*c.t*(3-2*c.t)
   c.light.color.setHex(c.t===1?0x81ede6:c.t?0xff6c31:0xffb455)
  }
  for(const h of hatches){
   if(h.time>=0&&h.time<3){
    h.time=min(3,h.time+dt);h.hub.rotation.z=h.time*pi/1.5
    h.lights.forEach((l,i)=>l.color.setHex(h.time*4>i?0x73f8cd:0x423e3b))
    if(h.time===3){feedback(cabins[h.i][0]+' · 气密正常');tone(519,889,.227,.046)}
   }
  }
 }
 function change(key,v){
  if(key==='cart')order(v)
  if(key==='doors')for(const d of bayDoors)d.pin=false
  if(key==='lockers')for(const c of cases)lock(c.i,!!v)
  state[key]=v
 }
 return {state,change,cycle,deck,outside,hit,rover,cases,bayDoors,hatches,lift,ramp,get spin(){return spin},get angle(){return boom},get legs(){return legs}}
}
