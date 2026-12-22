import * as T from 'three'

// An original equipment alcove and three articulated crew companions.
export function collection({hold,group,mesh,box,disc,ring,line,add,ball,local,bake,cushion,label,flare,contact,machinery,gunDeck,tone}){
 const {PI:pi,sin,cos,min,max}=Math
 const ink=0x151d22,iron=0x454b4e,bone=0xd9cab1,brass=0xcd9055,steel=0xa4a8a4
 const teal=0x276f70,copper=0xaa6241,amber=0xffb552,blue=0x8ef7ff,olive=0x89925c
 const lamp=(c,...a)=>box(c,...a,0,0,0,true)
 const sides=[-1,1],names=['弧光','铆钉','司仪','机务车'],ids=['OR-5','MT-4','VE-9','K-07']
 function model(type){
  const root=new T.Group(),head=group(root),spin=group(root),parts=[]
  root.name=ids[type]
  if(type===0){
   // Enclosed spherical drive with a stationary fork and a binocular bridge.
   spin.position.y=.284
   add(ball,0x263334,0,0,0,.269,.269,.269)
   for(let i=0;i<16;i++)local(0,0,0,0,()=>{
    for(let s of sides){
     add(cushion,i%4===0?brass:teal,.068*s,.261,0,.12,.028,.088,0,0,-s*.218)
     box(iron,.029*s,.277,0,.02,.007,.034)
     disc(steel,.094*s,.269,0,.008,.007)
    }
    box(ink,0,.268,0,.014,.024,.07)
   },pi*i/8)
   for(let s of sides){
    ring(s*.159,0,0,.223,.013,steel,0,pi/2)
    disc(iron,.228*s,0,0,.147,.071,0,0,pi/2)
    disc(teal,.266*s,0,0,.113,.027,0,0,pi/2)
    for(let i=0;i<6;i++)local(.285*s,0,0,0,()=>box(brass,0,.076,0,.012,.034,.018),i*pi/3)
   }
   bake(spin)
   for(let s of sides){
    disc(ink,s*.281,.284,0,.077,.048,0,0,pi/2)
    disc(brass,s*.312,.284,0,.041,.017,0,0,pi/2)
    line(steel,[s*.29,.284,0],[s*.254,.562,0],.027)
    line(teal,[s*.254,.562,0],[s*.118,.642,0],.027)
    line(0x2f4441,[s*.282,.331,0],[s*.208,.57,.072],.012)
   }
   bake(root)
   head.position.set(0,.653,.022)
   add(cushion,teal,0,0,0,.44,.158,.227)
   add(cushion,ink,0,0,.107,.407,.128,.062)
   for(let s of sides){
    box(brass,.219*s,0,0,.031,.111,.17)
    for(let j=0;j<4;j++)lamp(blue,s*(.064+j*.026),.006,.145,.018,.048-j*.006,.009)
    line(steel,[s*.149,.068,-.05],[s*.221,.169,-.112],.009)
    lamp(amber,s*.221,.17,-.113,.026,.018,.023)
   }
   bake(head)
  }else if(type===1){
   // Twin caterpillar bogies and a folding service arm.
   for(const s of sides){
    const wheels=group(root,s*.229,.151,0)
    add(cushion,ink,0,0,0,.157,.262,.51)
    for(let z of [-.138,.138]){
     disc(iron,0,0,z,.137,.162,0,0,pi/2)
     disc(steel,s*.081,0,z,.092,.011,0,0,pi/2)
     disc(ink,s*.093,0,z,.064,.017,0,0,pi/2)
     disc(copper,s*.101,0,z,.032,.01,0,0,pi/2)
    }
    for(let i=-5;i<=5;i++)for(let j of sides)box(iron,0,j*.129,i*.041,.164,.031,.021)
    bake(wheels)
    for(let j=0;j<2;j++){
     const rotor=group(wheels,s*.103,0,j?.138:-.138)
     for(let i=0;i<3;i++)box(brass,0,0,0,.011,.092,.015,pi*i/3)
     bake(rotor);parts.push(rotor)
    }
   }
   add(cushion,olive,0,.382,0,.469,.429,.403)
   for(let s of sides){
    add(cushion,iron,s*.222,.472,0,.079,.442,.331)
    for(let j=0;j<7;j++)box(steel,s*.269,.327+.039*j,0,.021,.02,.184)
   }
   box(ink,0,.414,.204,.321,.235,.02)
   for(let j=0;j<4;j++)box(steel,-.058,.353+.041*j,.221,.167,.021,.016)
   for(let j=0;j<3;j++)lamp(j===2?amber:blue,.087,.349+.06*j,.224,.051,.029,.023)
   disc(iron,0,.616,0,.135,.134)
   bake(root)
   head.position.set(0,.724,.02)
   add(cushion,bone,0,0,0,.42,.249,.313)
   box(ink,0,.005,.148,.367,.19,.039)
   for(let j=-1;j<=1;j++){
    disc(brass,j*.106,.015,.179,.048,.045,pi/2)
    disc(ink,j*.106,.015,.205,.039,.018,pi/2)
    disc(j===0?amber:0x77beab,j*.106,.015,.218,.026,.012,pi/2,0,0,true)
   }
   box(olive,0,.135,0,.44,.036,.325)
   for(let j=-2;j<=2;j++)box(iron,j*.067,.156,0,.032,.013,.256)
   bake(head)
   const tool=group(root,-.255,.488,0)
   line(steel,[0,0,0],[-.085,.265,.043],.031)
   line(olive,[-.085,.265,.043],[-.019,.327,.185],.031)
   for(let s of sides)line(brass,[-.019,.327,.185],[s*.041-.019,.344,.252],.014)
   disc(ink,-.089,.267,.043,.063,.048,0,0,pi/2)
   bake(tool);parts.push(tool)
  }else{
   // Copper interpreter with a broad smoked-glass face and fan collar.
   const torso=group(root,0,.761,0)
   add(cushion,ink,0,.133,0,.257,.316,.197)
   add(cushion,copper,0,.312,0,.426,.327,.24)
   add(cushion,0xc88351,0,.275,.122,.29,.236,.076)
   box(ink,0,.287,.166,.223,.086,.018)
   for(let j=0;j<8;j++)lamp(j%3?amber:blue,-.085+.024*j,.289,.178,.013,.043,.011)
   for(let j=0;j<4;j++)disc(j%2?ink:brass,0,.043+j*.032,0,.155,.026)
   for(let s of sides){
    for(let j=0;j<4;j++)line(j%2?brass:iron,[s*.15,.349,.12],[s*(.109-.021*j),.462,.128],.012)
    disc(ink,s*.236,.368,0,.074,.094,0,0,pi/2)
   }
   disc(iron,0,.513,0,.076,.102)
   bake(torso)
   for(const s of sides){
    const leg=group(root,s*.108,.796,0),knee=group(leg,0,-.341,0)
    add(cushion,copper,0,-.144,0,.146,.289,.161)
    for(let k of sides)line(steel,[k*.052,-.15,.064],[k*.052,-.314,.052],.013)
    bake(leg)
    disc(ink,0,0,0,.073,.171,0,0,pi/2)
    add(cushion,brass,0,-.194,0,.119,.284,.124)
    add(cushion,ink,0,-.392,.045,.166,.109,.249)
    box(copper,0,-.35,.092,.151,.066,.158)
    bake(knee)
    const arm=group(torso,s*.273,.365,0),elbow=group(arm,0,-.285,0)
    add(cushion,brass,0,-.118,0,.114,.276,.125)
    disc(iron,0,-.263,0,.044,.136,0,0,pi/2)
    bake(arm)
    add(cushion,copper,0,-.119,0,.097,.186,.104)
    disc(steel,0,-.231,0,.038,.078)
    add(cushion,brass,0,-.274,.008,.094,.087,.055)
    for(let i=-1;i<=1;i++)box(iron,i*.031,-.343,.014,.021,.091,.027,-.216)
    bake(elbow)
    parts.push({s,leg,knee,arm,elbow})
   }
   head.position.set(0,1.408,0)
   add(cushion,copper,0,0,0,.339,.268,.252)
   add(cushion,brass,0,.086,.031,.422,.075,.261)
   add(cushion,ink,0,.006,.111,.368,.122,.069)
   for(let j=-5;j<=5;j++)lamp(j%3?0x67e1d3:0xffda95,j*.026,.009,.149,.015,.023+.031*Math.abs(cos(j)),.008)
   for(let s of sides){
    disc(iron,s*.183,-.027,0,.075,.041,0,0,pi/2)
    disc(brass,s*.214,-.027,0,.048,.028,0,0,pi/2)
   }
   for(let i=-3;i<=3;i++)box(ink,i*.024,-.095,.134,.011,.044,.009)
   bake(head)
  }
  function animate(t,dist=0,move=0,nod=0){
   head.rotation.set(.063*sin(t*2.14)+.198*nod,.337*sin(t*.94),.052*sin(1.39*t))
   if(!type)spin.rotation.x=dist/.287+.033*sin(t*2)
   if(type===1){
    parts.slice(0,4).forEach(q=>q.rotation.x=dist/.111)
    parts[4].rotation.x=.362*sin(t*1.39)+.329*nod
   }
   if(type===2)for(let {s,leg,knee,arm,elbow} of parts){
    const wave=s===1?max(0,sin(.86*t)+.19)*.814:0,stride=move*sin(dist*6)*s
    leg.rotation.x=.511*stride;knee.rotation.x=.716*max(0,-stride)
    arm.rotation.x=-.29+.396*stride-.756*wave
    arm.rotation.z=s*(.167+.595*wave)
    elbow.rotation.x=-.49-1.635*wave;elbow.rotation.z=s*.233*sin(6*t)*wave
   }
  }
  return {root,animate}
 }
 const angle=1.142,exhibit=group(hold,4.318*sin(angle),.137,-4.318*cos(angle))
 exhibit.rotation.y=-angle
 for(let k=-1;k<=1;k++){
  box(iron,k*.913,1.226,-.286,.897,2.411,.155)
  box(ink,k*.913,1.222,-.19,.835,2.264,.064)
  for(let i=0;i<13;i++)box(0x32373a,k*.913,.19+i*.164,-.143,.779,.013,.02)
  lamp(0xffdfa6,k*.913,2.28,.042,.656,.03,.03)
  box(iron,k*.913,2.336,.044,.899,.098,.575)
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*.832
  disc(ink,x,.131,.078,.362,.225)
  disc(steel,x,.242,.078,.371,.029)
  ring(x,.26,.078,.358,.009,brass)
  label(exhibit,ids[i],x,.14,.452,.387,.081)
 }
 // A holographic planetary chart, a floating practice sphere and two lit props.
 bake(exhibit)
 const orrery=group(exhibit,-.53,1.733,.116)
 add(ball,0x89edff,0,0,0,.111,.111,.111,0,0,0,true)
 for(let k=0;k<3;k++){
  const r=.209+k*.092
  add(new T.TorusGeometry(r,.003,6,72),0x86c6d1,0,0,0,1,1,1,.46*k,.61*k,0,true)
  add(ball,k%2?amber:blue,r,0,0,.026,.026,.026,0,0,0,true)
 }
 bake(orrery)
 const orb=group(exhibit,.139,1.481,.028)
 add(ball,0xb9a793,0,0,0,.118,.118,.118)
 for(let i=0;i<6;i++)local(0,0,0,i*pi/3,()=>{
  disc(ink,0,0,.115,.032,.019,pi/2)
  disc(0xff6d46,0,0,.128,.016,.013,pi/2,0,0,true)
 })
 bake(orb)
 const stripes=[]
 for(const s of sides){
  const x=s*1.289,c=s>0?0xa267fa:0x61deff
  box(iron,x,1.148,.069,.108,2.15,.131)
  disc(steel,x,.694,.18,.036,.285)
  for(let j=0;j<7;j++)disc(ink,x,.57+.032*j,.18,.041,.018)
  const core=mesh(exhibit,new T.CylinderGeometry(.016,.017,1.263,18),new T.MeshBasicMaterial({color:0xeeffff}),x,1.459,.18)
  const veil=mesh(exhibit,new T.CylinderGeometry(.026,.026,1.262,18),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.64,depthWrite:false}),x,1.459,.18)
  const dots=[]
  for(let j=0;j<17;j++)dots.push(flare(exhibit,x,.84+.078*j,.186,c,.229,.29))
  stripes.push({core,veil,dots})
 }
 bake(exhibit)
 const light=new T.PointLight(0xffe0ba,3.45,3.55);light.position.set(0,2.265,1.162);exhibit.add(light)
 const models=[0,1,2].map(i=>{const b=model(i);b.root.position.set((i-1)*.832,.264,.075);exhibit.add(b.root);return b})
 const cart=machinery.rover,original=group(cart)
 for(const o of [...cart.children])if(o!==original)original.add(o)
 const shared=group(cart)
 shared.rotation.y=pi
 const stock=[0,1,2].map(model)
 const friend=group(gunDeck.scene,-.879,-1.23,.715)
 friend.rotation.y=1.833
 const last=cart.position.clone()
 let chosen=0,dist=0,on=true,shine=1,lastMoving=0
 function choose(i,speak=true){
  chosen=i;original.visible=i===3
  if(i===3)cart.add(original);else original.removeFromParent()
  shared.clear();friend.clear()
  if(i!==3)shared.add(stock[i].root)
  const behind=i===3?original.clone():stock[i].root.clone()
  friend.add(behind);friend.scale.setScalar(i===2?.81:1.06)
  if(speak){
   machinery.change('cart',1)
   tone([635,256,412,360][i],[1120,479,701,614][i],.197,.04)
   tone([958,365,579,510][i],[814,264,443,451][i],.292,.014,'triangle')
  }
 }
 choose(0,false)
 function lights(){
  on=!on;tone(on?110:811,on?932:105,.489,.04)
 }
 function update(t,dt,show,seatTime){
  const d=cart.position.distanceTo(last);dist+=d;last.copy(cart.position)
  lastMoving+=((d>.0001?1:0)-lastMoving)*min(1,dt*8)
  if(chosen!==3)stock[chosen].animate(t,dist,lastMoving,0)
  if(show){
   models.forEach((b,i)=>b.animate(t,0,0,i===chosen?.3:0))
   orrery.rotation.y=t*.639;orb.rotation.y=-t*1.2;orb.position.y=1.553+.061*sin(t*1.815)
   shine+=((on?1:0)-shine)*min(1,dt*8)
   for(const {core,veil,dots} of stripes){
    for(const o of [core,veil]){o.scale.y=max(.0001,shine);o.position.y=.83+.63*shine}
    dots.forEach((q,j)=>q.visible=j<shine*17)
   }
  }
  if(seatTime!=null){
   const f=min(1,max(0,(seatTime-5.632)/2.644))
   friend.position.z=1.956-2.314*f
   friend.rotation.y=2.525-1.404*f+.152*sin(seatTime*2)
   friend.rotation.z=.052*sin(seatTime*4)
   if(chosen!==3){
    const companion=stock[chosen]
    companion.animate(seatTime,1.23*f,Number(f>0&&f<1),sin(seatTime*3))
    const a=[],b=[]
    companion.root.traverse(o=>{if(o.isGroup)a.push(o)})
    friend.children[0].traverse(o=>{if(o.isGroup)b.push(o)})
    b.forEach((o,i)=>o.quaternion.copy(a[i].quaternion))
   }
  }
 }
 function aim(cam,aspect,az,alt,zoom){
  const d=2.588*min(1.2,zoom)
  cam.position.copy(exhibit.localToWorld(new T.Vector3(sin(az)*.872,1.39+alt*.461,d)))
  cam.lookAt(exhibit.localToWorld(new T.Vector3(0,1.18,0)))
  cam.fov=min(111,max(63,Math.atan(.67/aspect)*360/pi))*min(1,zoom)
  cam.updateProjectionMatrix()
 }
 const ray=new T.Raycaster()
 function pick(cam,x,y){
  ray.setFromCamera({x,y},cam)
  return models.findIndex(q=>ray.intersectObject(q.root,true).length)
 }
 return {choose,update,aim,exhibit,pick,lights,names,ids,get chosen(){return chosen},get on(){return on}}
}
