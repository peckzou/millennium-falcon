import * as T from 'three'

// The ladder, chair, operator, yoke and switch guards all share the same
// coordinate frame. A planted hand or boot is tracked in this frame.
const {sin,cos,PI:pi,min,max}=Math,V=T.Vector3
const clamp=x=>min(1,max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x))
const span=(t,a,b)=>smooth((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t
const down=new V(0,-1,0),up=new V(0,1,0),sides=[-1,1]
const xyz=(...n)=>new V(...n)
const deck=-1.25,step=.29,count=10,floor=deck-step*count
const iron=0x323539,ash=0x959390,coal=0x15191e,tan=0xc8bc9f,bronze=0xb0783e,rust=0x813518
export function boarding({gunDeck,rig,suit,group,mesh,box,disc,ring,line,add,ball,local,bake,cushion,tex,tone}){
 const scene=gunDeck.scene,loft=group(scene),roof=group(scene),extension=group(scene),room=group(scene),ladder=group(scene),seat=group(scene)
 const actor=suit.clone();scene.add(actor)
 const part=name=>actor.getObjectByName(name),body=part('Torso'),head=part('Helmet')
 const lamp=(col,x,y,z,w,h,d)=>box(col,x,y,z,w,h,d,0,0,0,true)
 const surface=new T.MeshStandardMaterial({map:tex.grating,color:0x7a8086,roughness:.57,metalness:.43})
 function grate(x,z,w,d,y){
  const g=new T.PlaneGeometry(w,d)
  const uv=g.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*w*.8,uv.getY(i)*d*.8)
  mesh(room,g,surface,x,y,z).rotation.x=-pi/2
  box(iron,x,y-.075,z,w,.135,d)
 }
 grate(0,-.55,5.3,2.19,deck)
 grate(-1.18,1.72,2.93,2.36,deck)
 grate(.64,1.3,4.42,3.24,floor)
 bake(room)
 // Stepped bulkheads, cable looms, illuminated guide rails.
 for(let i=-4;i<=3;i++){
  const y=floor+1.1+i*.416
  box(i%2?0x393938:0x4a4842,.7,y,-.188,4.1,.414,.18)
  for(let s of sides){
   box(coal,.7+.72*s,y,-.056,.56,.346,.103)
   add(cushion,0x635d4c,.7+.72*s,y,.008,.505,.306,.086)
   box(iron,.7+s*1.213,y,.013,.298,.376,.121)
   for(let j=-2;j<=2;j++)box(coal,.7+s*1.213,y+.054*j,.078,.221,.028,.021)
  }
 }
 for(let s of sides){
  const x=.7+s*.303
  line(ash,[x,floor,.62],[x,deck+.24,.62],.043)
  for(let k=0;k<4;k++)line([coal,bronze,coal,ash][k],[.7+s*(.428+k*.046),floor,.154],[.7+s*(.428+k*.046),deck,.154],.019)
  for(let k=0;k<6;k++){
   const y=floor+k*.58
   box(iron,x,y,.334,.086,.091,.562)
   disc(k===5?bronze:iron,x,y,.62,.055,.124)
   disc(ash,x,y,.679,.019,.021,pi/2)
   box(iron,.7+.852*s,y+.288,.09,.094,.562,.085)
   lamp(k===4?0xffc37c:0x91cee9,.7+.852*s,y+.288,.14,.041,.424,.023)
   if(k<5)box(s>0?0xb88341:iron,.7+s*1.489,y+.305,.573,.13,.578,1.294)
  }
 }
 for(let j=0;j<=count;j++){
  const y=floor+step*j
  line(ash,[.4,y,.62],[1,y,.62],.028)
  for(let k=-6;k<=6;k++)disc(k%5===0?bronze:0x555758,.7+k*.042,y,.62,.032,.025,0,0,pi/2)
 }
 bake(ladder)
 for(const s of sides)line(ash,[.7+s*.303,deck,.62],[.7+s*.303,deck+1.58,.62],.042)
 for(let i=1;i<=5;i++)line(iron,[.4,deck+step*i,.62],[1,deck+step*i,.62],.029)
 bake(extension)
 // Padded compartment and seal around the hatch.
 for(let k=-5;k<=5;k++){
  const x=.42*k
  box(coal,x,1.323,.4,.417,.151,4.14)
  for(let i=0;i<6;i++)add(cushion,0x625d58,x,1.234,-1.183+i*.641,.406,.129,.61)
  if(k%2===0)lamp(0xffd292,x,1.147,.277,.076,.012,1.56)
 }
 bake(roof)
 // The lower shaft extends up past the station ceiling.
 for(let i=-5;i<=5;i++){
  const x=i*.438
  box(iron,x,2.966,-1.1,.446,3.662,.185)
  box(0x464340,-1.651,2.866,x,.16,3.816,.458)
  box(0x423d38,x,2.963,2.599,.45,3.862,.163)
  box(iron,x,4.371,.78,.458,.126,3.721)
  for(let k=0;k<5;k++){
   add(cushion,0x524a41,x,1.416+.654*k,-.963,.382,.601,.136)
   add(cushion,0x65594d,-1.515,1.416+.654*k,x,.123,.619,.385)
  }
  if(i%2===0){
   lamp(0x9be8ff,-1.444,2.49,x,.033,1.581,.038)
   lamp(0xffc788,x,2.49,-.882,.041,1.568,.025)
  }
 }
 bake(loft)
 for(let s of sides){
  for(let i=0;i<10;i++){
   const z=-1.395+.4*i
   add(cushion,0x605b50,s*2.35,.09,z,.265,2.76,.393)
   for(let h of [-.82,.624]){
    box(iron,s*2.186,h,z,.094,.362,.38)
    for(let a=-2;a<=2;a++)box(coal,s*2.132,h+.052*a,z,.024,.031,.288)
   }
   if(i%3===0)lamp(0xf8c57a,s*2.147,.023,z,.064,.509,.133)
  }
  for(let x of [.1,.313]){
   box(coal,s*x,deck+.012,-.113,.068,.026,1.966)
   box(ash,s*x,deck+.029,-.113,.029,.017,1.954)
  }
 }
 for(let i=-5;i<=5;i++){
  const z=i*.43+.41
  box(0x2c3033,-1.512,-2.673,z,.124,3.158,.459)
  for(let j=0;j<5;j++)add(cushion,0x5e5445,-1.419,-3.957+j*.62,z,.086,.6,.407)
  if(i%3===0)lamp(0xffce84,-1.358,-2.62,z,.036,1.78,.06)
  box(0x2a3034,.29+i*.423,-2.747,-.355,.43,3.287,.172)
 }
 for(let i=-5;i<6;i++){
  box(0x444140,i*.451,-1.67,2.603,.442,6.56,.095)
  for(let j=-6;j<=2;j++){
   add(cushion,0x544f43,i*.451,j*.522,2.534,.395,.485,.127)
   if(i%3===0)lamp(0xffd598,i*.451,j*.522,2.461,.043,.302,.023)
  }
 }
 for(let j=0;j<12;j++)box(j%2?coal:bronze,.35+j*.081,deck+.005,.489,.046,.011,.102,0,.438)
 bake(room)
 // A low seat with independently sliding carriage and leather bolsters.
 disc(coal,0,-.995,0,.153,.336);disc(ash,0,-1.064,0,.16,.094)
 for(let i=0;i<7;i++)disc(i%2?iron:coal,0,-1.119+.034*i,0,.172,.021)
 box(iron,0,-1.174,0,.642,.092,.369)
 add(cushion,coal,0,-.85,0,.589,.159,.502)
 add(cushion,0x824d32,0,-.775,-.021,.523,.098,.493)
 local(0,-.44,.263,0,()=>{
  add(cushion,coal,0,0,0,.573,.74,.114)
  for(let i=-2;i<3;i++)add(cushion,0x754527,0,i*.131,-.083,.523,.128,.114)
  box(iron,0,0,.072,.46,.53,.039)
  for(let j=-3;j<=3;j++)box(coal,0,.04*j,.096,.324,.018,.021)
  for(const s of sides){
   line(ash,[s*.265,-.361,.058],[s*.265,.302,.058],.019)
   add(cushion,0x67402b,s*.237,0,-.103,.092,.648,.132)
   disc(ash,s*.294,-.315,0,.077,.063,0,0,pi/2)
   disc(coal,s*.294,-.315,0,.049,.077,0,0,pi/2)
  }
 },.195)
 bake(seat)
 const cabinLight=new T.PointLight(0xffd4a4,2.8,3.9),follow=new T.PointLight(0xacdcff,1.62,3.78)
 scene.add(cabinLight,follow)
 const toggles=[],switchFaces=[]
 for(let s of sides){
  const x=s*.456
  box(iron,x,-.363,-.666,.227,.207,.099)
  box(ash,x,-.363,-.612,.215,.192,.012)
  box(0x242428,x,-.363,-.603,.205,.178,.012)
  line(coal,[s*.541,-.439,-.689],[s*.751,-.53,-.783],.034)
  for(let j=0;j<2;j++){
   const dx=x+s*(j-.5)*.092
   box(coal,dx,-.367,-.587,.061,.126,.022)
   disc(ash,dx,-.363,-.565,.031,.034,pi/2)
   for(const a of sides)disc(0x827e77,dx+.038*a,-.403,-.574,.006,.055)
   lamp(0xcfc0a4,dx,-.427,-.562,.032,.006,.006)
  }
 }
 bake(room)
 for(let s of sides)for(let i=0;i<2;i++){
  const root=group(scene,s*(.456+(i-.5)*.092),-.363,-.542)
  disc(iron,0,0,0,.019,.062,0,0,pi/2)
  disc(ash,0,0,.038,.011,.071,pi/2)
  add(cushion,i?0xf2ddae:0xde622e,0,0,.078,.048,.037,.056)
  bake(root)
  const indicator=mesh(scene,new T.BoxGeometry(.042,.014,.011),new T.MeshBasicMaterial(),root.position.x,-.293,-.587)
  toggles.push({root,indicator,initial:i?1:0})
  const g=mesh(root,new T.BoxGeometry(.079,.101,.116),new T.MeshBasicMaterial({visible:false}),0,0,.034)
  switchFaces.push(g)
 }
 const limbs=sides.map(s=>{
  const upper=part('Arm '+s),fore=part('Forearm '+s),leg=part('Thigh '+s),calf=part('Calf '+s)
  // Split the sculpted gloves/boots at the joint so contact can stay fixed.
  for(const o of [...fore.children])if(o.position.y<-.257)o.removeFromParent()
  const ankle=group(calf,0,-.397,0)
  for(const o of [...calf.children])if(o!==ankle&&o.position.y<-.378){ankle.add(o);o.position.y+=.397}
  const glove=group(scene),digits=[]
  add(ball,0x3b312a,s*.033,0,.027,.042,.065,.046)
  add(cushion,0x675444,s*.05,0,.048,.047,.094,.039)
  for(let i=-1;i<2;i++)box(0x211d1a,s*(.05+.011*i),0,.068,.004,.068,.003)
  bake(glove)
  for(let i=0;i<4;i++){
   const finger=group(glove,s*.049,.038-i*.024,.006)
   add(cushion,0x544638,0,0,-.019,.026,.022,.051)
   box(coal,s*.013,0,-.013,.004,.02,.01)
   bake(finger)
   const tip=group(finger,0,0,-.037)
   add(ball,0x312b26,0,0,-.023,.014,.012,.031)
   bake(tip);digits.push([finger,tip])
  }
  const thumb=group(glove,s*.019,.028,.054)
  add(ball,0x594a3d,-s*.007,.029,-.013,.02,.042,.02,-.421)
  add(ball,0x312e2a,-s*.015,.061,-.039,.016,.016,.032,-.331)
  bake(thumb)
  return {s,upper,fore,leg,calf,ankle,glove,digits,thumb}
 })
 // Two-link solution in the shoulder or hip's own coordinate system.
 function bend(a,b,goal,pole,u,v){
  const d=goal.clone().sub(a.position),length=min(d.length(),u+v-.0001)
  d.normalize()
  const along=(u*u-v*v+length*length)/(2*max(.001,length))
  const mid=pole.addScaledVector(d,-pole.dot(d)).normalize().multiplyScalar(Math.sqrt(max(0,u*u-along*along))).addScaledVector(d,along)
  const far=d.multiplyScalar(length).sub(mid).normalize()
  a.quaternion.setFromUnitVectors(down,mid.normalize())
  b.quaternion.setFromUnitVectors(down,far.applyQuaternion(a.quaternion.clone().invert()))
 }
 function stepPoint(t,index){
  // A limb advances two rungs during its swing, then bears weight for one beat.
  const stride=clamp((t-.84)/5.4)*10

  let n=0,air=0
  for(let i=index;i<=10;i+=2){
   const p=span(stride,i-1,i)
   n=mix(n,i,p);air+=sin(pi*p)
  }
 
  return {n,air}
 }
 function pose(t,side,reach,kick,pressed,h,v,clock,view){
  const lower=side<0,ladderBase=lower?deck+count*step:floor,dir=lower?-1:1
  const progress=clamp((t-.84)/5.4)
  const mount=span(t,6.1,7.23),across=span(t,7,8.2),sit=span(t,8.17,9.46),slide=span(t,9.56,10.74)
  const grip=span(t,10.33,11.29),lean=sin(sit*pi),come=span(t,.06,.84)
  const tune=reach?.amt||0,sign=reach?(reach.id<2?-1:1):0
  const idle=sin(clock*2.5)*.008
  
  // The lower access ladder is placed above the lower platform instead.
  const retract=span(t,5.83,7.078)
  ladder.position.y=lower?count*step+retract*2.97:0
  roof.visible=!lower;loft.visible=extension.visible=lower
  extension.position.y=ladder.position.y
  seat.position.z=.535-.693*slide
  let py=ladderBase+dir*(progress*step*count)+.01
  const active=come*(1-mount),phase=progress*10*pi
  const pz=1.103-.062*come+.02*cos(phase)*active
  actor.position.set(.7*(1-across)+.029*sin(phase)*active,
   py-.128*active-.018*cos(phase*2)*active-.31*sit+.009*sin(across*pi*2)**2,
   mix(pz,.252,mount)+.283*sit-.693*slide)
  body.rotation.set(-.12*active-.314*lean-.139*slide-.22*tune+.046*kick+idle,-.187*sign*tune-.108*h*grip,.046*sin(phase)*active-.083*sign*tune)
  head.rotation.set(.39*dir*active-.23*mount*(1-grip)-tune*.27+v*.194+.025*sin(clock*1.8),.378*sin(mount*pi)-sign*.57*tune-.18*h,.068*sign*tune)
  actor.updateMatrixWorld(true)
  const hands=[]
  for(let k=0;k<2;k++){
   const {s,leg,calf,ankle,upper,fore,glove,digits,thumb}=limbs[k]
   const foot=stepPoint(t,k+1),hand=stepPoint(t,2-k)
   const finalStep=span(t,6.05+.43*k,6.78+.43*k)
   const cross=span(t,6.97+.54*k,7.7+.54*k)
   const stepH=Math.sin(pi*finalStep)*.158+sin(pi*cross)*.09
   const landing=deck
   let footPos=new V(.7+s*.105,mix(ladderBase+.116+dir*step*foot.n+foot.air*.069,landing+.086,finalStep),
     mix(mix(1.1,.746,come)+foot.air*.164,.265,finalStep))
   footPos.x-=.7*cross
   footPos.y+=stepH
   footPos.z+=-.305*sit-.485*slide
   footPos.x+=s*(.07*sit)
   bend(leg,calf,actor.worldToLocal(footPos),new V(s*.41,.01,-1),.403,.397)
   ankle.quaternion.copy(calf.quaternion).invert().multiply(leg.quaternion.clone().invert())
   ankle.rotateX(.265*foot.air+.103*sin(finalStep*pi))
   const climb=new V(.7+s*.174,ladderBase+step*(dir*hand.n+5),.62+.163*hand.air)
   if(!lower){
    const holdRail=span(t,3.23,4.147)
    climb.x=mix(climb.x,.7+s*.294,holdRail)
    climb.y=min(deck+.203,climb.y)
    climb.z+=.082*holdRail
   }
   const catchRung=span(t,.09+.28*k,.588+.27*k),release=lower?span(t,4.97+k*.31,5.59+.25*k):span(t,3.83+k*.35,4.716+.36*k)
   const hanging=new V(actor.position.x+s*.306,actor.position.y+.76+.176*sit,actor.position.z-.07-.248*sit)
   const w=catchRung*(1-release)
   const target=hanging.lerp(climb,w)
   if(!lower){
    const brace=span(t,3.64,4.47)*(1-span(t,6.193,7.18))
    target.lerp(new V(.7+s*.296,mix(actor.position.y+1.35,deck+.2,span(t,3.931,4.62)),.651),brace)
   }
   target.x+=s*.071*sin(pi*release)
   target.y+=.139*sin(pi*sit)
   const g=span(t,10.25+.227*k,11.084+.221*k)
   const held=rig.yoke.localToWorld(new V(s*.209,.061,.046))
   target.lerp(held,g)
   target.y+=.132*sin(g*pi)
   const q=reach&&sign===s?tune:0
   if(q){
    const key=toggles[reach.id].root.localToWorld(new V(0,0,.08))
    target.lerp(key,q);target.y+=sin(pi*q)*.137;target.z+=sin(pi*q)*.096
   }
   glove.position.copy(target)
   glove.rotation.set(-1.15*(1-g)*(1-w),0,s*w*pi/2)
   glove.quaternion.slerp(rig.yoke.quaternion,g*(1-q))
   const curl=clamp(.12+w*(1-hand.air)+g*(1-.72*sin(q*pi))-.38*q)
   for(let i=0;i<4;i++){
    digits[i][0].rotation.y=s*(.149+.86*curl)
    digits[i][1].rotation.y=s*(.225+.92*curl)
   }
   thumb.rotation.x=.238-.239*(pressed?1:0)-kick*.154
   thumb.rotation.z=s*(.168-.252*(pressed?1:0))
   const wrist=glove.localToWorld(new V(.021*s,-.014,.059))
   bend(upper,fore,body.worldToLocal(wrist.clone()),new V(.583*s,-1,.129),.282,.279)
   hands.push(target)
  }
  // Back and helmet alone disappear when the lens reaches the helmet interior.
  const eye=view>.618
  seat.visible=!eye
  for(const c of body.children)c.visible=!eye||c.name.startsWith('Arm ')
  for(let l of limbs)for(let obj of l.upper.children)if(obj!==l.fore)obj.visible=!eye
  actor.visible=true
  cabinLight.position.set(-.49,actor.position.y+1.93,1.12)
  follow.position.set(1.808,actor.position.y+1.307,1.69)
  follow.intensity=1.61+.33*active
  return hands
 }
 // A continuous cubic camera path. The ladder section tracks the moving hip,
 // rather than interpolating between poses sampled a rung apart.
 function curve(t,keys){
  let j=0;while(j<keys.length-2&&keys[j+1][0]<=t)j++
  const a=keys[max(0,j-1)],b=keys[j],c=keys[j+1],d=keys[min(keys.length-1,j+2)]
  const x=clamp((t-b[0])/(c[0]-b[0]))
  return b.slice(1).map((n,i)=>{
   const k=i+1,w=c[0]-b[0]
   return mix(n,c[k],smooth(x))+x*(1-x)*w*((1-x)*(c[k]-a[k])/(c[0]-a[0])-x*(d[k]-b[k])/(d[0]-b[0]))
  })
 }
 const script=[
  [0,1.56,1.111,2.362,.697,.954,1.02,72],
  [1.6,1.85,1.218,2.206,.689,.974,.821,67],
  [3.65,2.005,.973,1.461,.702,.941,.849,72],
  [5.74,1.818,1.513,1.929,.7,1.01,.737,65],
  [7.18,1.98,.178,1.537,.645,-.274,.353,61],
  [8.17,1.934,-.023,.079,.05,-.306,.335,56],
  [9.46,1.751,-.304,-.482,0,-.457,.391,54],
  [10.52,1.271,.074,-.39,.053,-.306,-.15,57],
  [11.34,1.035,.17,.07,.038,-.298,-.46,52],
  [12.48,.795,.058,.214,.266,-.301,-.521,47],
  [13.85,1.173,.216,.452,.115,-.299,-.407,51],
  [15.26,.76,.196,.807,.106,-.2,-.644,56],
  [16.86,.624,.143,.756,.107,-.174,-.782,62]
 ]
 const state={time:0,elapsed:0,active:false,auto:false,side:1,view:0,desired:1,press:null,queued:-1,fire:false}
 const ray=new T.Raycaster()
 function pick(camera,x,y){
  ray.setFromCamera({x,y},camera)
  return switchFaces.findIndex(o=>ray.intersectObject(o,false).length)
 }
 const levers=[0,1,0,0],finish=17.06
 function start(side=1){
  Object.assign(state,{time:0,elapsed:0,active:true,auto:true,side,view:0,desired:1,press:null,queued:-1,fire:false})
  levers.fill(0)
  tone(62,134,.528,.061,'triangle')
 }
 function change(id){
  if(state.auto||!state.active)return
  if(state.press){state.queued=id;return}
  state.press={id,t:0}
 }
 function flip(id){
  levers[id]=1-levers[id]
  tone(624,141,.079,.087,'triangle');tone(1476,911,.062,.031)
 }
 function advance(dt,commit){
  state.elapsed+=dt
  if(state.auto){
   const a=state.time,b=state.time=min(finish,a+dt)
   for(let i=0;i<11;i++){
    const k=.72+i*.54
    if(a<k&&b>=k){tone(i%2?164:198,66,.134,.047,'triangle');tone(903,287,.062,.019)}
   }
   for(const k of [7.54,8.11,9.296,10.698,11.04,11.295])if(a<k&&b>=k)tone(144,51,.139,.057)
   if(state.side<0&&a<5.83&&b>=5.83)tone(170,32,1.14,.05,'triangle')
   if(a<9.51&&b>=9.51)tone(56,206,1.18,.043,'triangle')
   for(const [i,k] of [[2,12.29],[0,13.676]])if(a<k&&b>=k)flip(i)
   state.fire=b>=14.58&&b<14.903
   state.view=span(b,15.65,finish)
   if(b>=finish){state.auto=false;state.fire=false}
  }else{
   state.view+=Math.sign(state.desired-state.view)*min(dt*1.14,Math.abs(state.desired-state.view))
   const p=state.press
   if(p){
    const before=p.t;p.t+=dt
    if(before<.34&&p.t>=.34){flip(p.id);commit(p.id)}
    if(p.t>=.773){state.press=null;if(state.queued!==-1){const i=state.queued;state.queued=-1;change(i)}}
   }
  }
 }
 function draw(camera,{kick,pressed,h,v,dt,aspect,values}){
  const {time:t,elapsed,side,auto}=state,view=smooth(state.view)
  const keys=curve(t,script)
  let reach=null
  for(const [id,hit] of [[2,12.29],[0,13.676]]){
   if(t>hit-.49&&t<hit+.61)reach={id,amt:span(t,hit-.49,hit-.03)*(1-span(t,hit+.151,hit+.61))}
  }
  if(!auto&&state.press){
   const {id,t}=state.press
   reach={id,amt:span(t,0,.32)*(1-span(t,.431,.773))}
  }
  for(let i=0;i<4;i++){
   const b=toggles[i],on=auto?levers[i]:values[i]
   b.root.rotation.x=mix(b.root.rotation.x,on?-.637:.637,1-Math.exp(-dt*31))
   b.indicator.material.color.setHex(on?0x93ffef:0xad5b27)
  }
  const hands=pose(t,side,reach,kick,pressed||state.fire,h,v,elapsed,view)
  rig.gloves.visible=false
  const base=side<0?deck+count*step:floor
  const dy=(base+(side<0?-1:1)*step*count*clamp((t-.84)/5.4))*(1-span(t,5.74,7.18))
  const point=new V(keys[0],keys[1]+dy,keys[2]),at=new V(keys[3],keys[4]+dy,keys[5])
  point.y+=sin(elapsed*3)*.007*(1-view)
  const pov=new V(0,-.091,.118+max(0,.62/aspect-.865))
  const arc=curve(view,[
   [0,point.x,point.y,point.z],
   [.24,.526,.178,.316],
   [.51,.319,.106,-.286],
   [.63,.164,.048,-.386],
   [.79,.031,-.037,-.287],
   [1,pov.x,pov.y,pov.z]
  ])
  const lens=new V(...arc)
  camera.position.copy(lens)
  camera.lookAt(at.lerp(new V(0,-.091,-1.124),view))
  camera.fov=mix(keys[6]+min(28,max(0,1.17-aspect)*39),74,view)
  camera.updateProjectionMatrix()
  return hands
 }
 const phases=[[.78,'进入竖井'],[6.32,'攀爬'],[8.204,'踏上平台'],[10.24,'入座'],[11.71,'握杆'],[14.52,'拨动开关'],[15.68,'训练射击'],[finish,'接管射击台']]
 function phase(){
  const label=phases.find(([end])=>state.time<end)?.[1]||''
  return label==='攀爬'?(state.side<0?'沿梯下降':'沿梯攀升'):label
 }
 return {state,draw,advance,start,phase,change,pick,actor,seat,limbs,toggles,finish,
  toggle(){state.desired=1-state.desired},
  stop(){state.active=state.auto=state.fire=false;state.press=null},
  skip(){state.auto=false;state.time=finish;state.fire=false;state.view=1;state.desired=1}
 }
}
