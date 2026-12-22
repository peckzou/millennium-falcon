// Open, independently inspectable deck model, using the hull's local axes (-Z forward).
export function buildSection({T,study,cutRoot,cutParts,banquette,walker,tex,mesh,group,local,plate,box,disc,line,piping,add,ring,bake,crate,panel,cushion,rand,insert}){
 const {PI:pi,sin,cos,abs,max,min,hypot}=Math,tau=pi*2
 const iron=0x424041,black=0x1d1b1d,steel=0x85817d,linen=0xe5dcc9,ash=0xa5a195,rust=0x8c4030,brass=0xa27c54,
 dark=0x343236,white=0xf6f3e6,blue=0x8accff,gold=0xfbb25f,copper=0x974928,ivory=0xffeac3,pitch=0x111115
 const signs=[-1,1],pipes=[iron,steel,black,brass,ash,iron],skin=[0xeeeade,0xe4deca,0xf5f0e1,0xe1ddd2,0xd3cfc4,0xaaa499]
 const sample=a=>a[Math.floor(rand()*a.length)]
 const root=cutRoot
 function finish(name){
  const node=group(root);node.name=name;node.userData.useArmor=true
  bake(node)
 }
 function mapped(g,key,c,x,y,z,u=1,v=1,rx=0,ry=0){
  const m=new T.MeshStandardMaterial({map:tex[key],bumpMap:tex[key],bumpScale:.021,metalness:.34,roughness:.61,color:c,side:T.DoubleSide})
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*u,uv.getY(i)*v)
  const node=mesh(root,g,m,x,y,z);node.rotation.set(rx,ry,0,'YXZ');return node
 }
 function deck(x,z,w,d,y=-.956,c=0x8d8783,ry=0,key='grating'){
  mapped(new T.PlaneGeometry(w,d),key,c,x,y,z,w/2.8,d/2.8,-pi/2,ry)
 }
 function point(x,y,z,c,k,range){const l=new T.PointLight(c,k,range);l.position.set(x,y,z);root.add(l)}
 function chrome(x,y,z,w,h,len){
  box(iron,x,y,z,w,h,len)
  box(ash,x,y+h*.51,z,w*.91,.046,len*.94)
  box(dark,x,y+h*.51+.03,z,w*.74,.047,len*.79)
  for(let i=0;i<6;i++)box(steel,x,y+h*.51+.07,z+(i-2.5)*len*.13,w*.69,.047,len*.069)
 }
 // Profiled cylinder, circumferential clamps and access cap.
 function tank(x,y,z,r,h,c,rx=0){
  local(x,y,z,0,()=>{
   disc(c,0,0,0,r,h)
   for(let s of signs){
    disc(iron,0,h*.487*s,0,r*1.05,.057)
    disc(steel,0,h*.525*s,0,r*.81,.045)
    disc(black,0,h*.55*s,0,r*.56,.046)
    disc(c,0,h*.573*s,0,r*.41,.042)
    disc(steel,0,h*.32*s,0,r*1.04,.027)
   }
  },rx)
 }
 // Hull, landing structures, forward forks and pressure seals
 insert(cutParts.filter(a=>{
  const [x,y,z]=a.mat.elements.slice(12,15)
  // Remove forward rim sectors in the passage and loading well.
  return !(z< -5.42&&z> -10.1&&x>6.19&&hypot(x,z)>11.9&&hypot(x,z)<13.1&&Math.abs(y)<.95)
 }).map(a=>{
  let c=a.c
  // Leave clearance between the deck grating and the lower hull cone.
  if(a.g.armor&&a.mat.elements[5]<0){
    const mat=a.mat.clone()
    mat.elements[13]-=.145
    a={...a,mat}
  }
  if(a.g.parameters?.radiusBottom===12.56){
   const mat=a.mat.clone()
   mat.elements[5]*=.67
   mat.elements[13]-=.236
   a={...a,mat}
  }
  if(a.light&&c===0x49bfff)c=0x86b7cf
  if(a.light&&c===0xdfffff){
   // Recess the light behind the exposed grille at the 34.52 m envelope.
   const mat=a.mat.clone()
   mat.elements[12]*=12.964/12.99
   mat.elements[14]*=12.964/12.99
   a={...a,mat}
  }
  if(a.g.armor&&c!==0x9a4d3d&&a.mat.elements[5]>0)c=sample(skin)
  return {...a,c}
 }))
 disc(black,0,-1.355,0,12.28,.49)
 mapped(new T.CircleGeometry(12.26,96),'grating',0x7f7d80,0,-1.01,0,9,9,-pi/2)
 for(let r of [2.57,5.05,5.18,7.72,8.03,10.56,11.59]){
  ring(0,-.984,0,r,.041,iron)
 }
 for(let i=0;i<100;i++)local(0,0,0,tau*i/100,()=>{
  if(i>=30&&i<=38)return
  box(iron,0,-.168,12.109,.774,1.762,.225)
  box(black,0,-.047,11.936,.688,1.657,.16)
  for(let j=0;j<3;j++){
   box(sample(pipes),0,.04+j*.17,11.818,.79,.1,.084)
   box(steel,-.241,.04+j*.17,11.738,.043,.135,.096)
  }
  box(iron,0,.606,12.219,.803,.152,1.022)
  if(i<13||i>87){
   box(steel,0,.637,12.866,.812,.153,.303)
   box(ash,0,-.618,12.866,.812,.147,.304)
   box(dark,0,.016,12.9945,.055,1.276,.071)
  }
 })
 function wedge(a,b,u,v,h,c,t=.128,slope=.14){
  const p=(r,t)=>[sin(t)*r,h-slope*(r-u),cos(t)*r]
  plate([p(u,a),p(v,a),p(v,b),p(u,b)],t,c)
 }
 for(let i=0;i<64;i++){
  const a=i*tau/64,b=(i+1)*tau/64
  if(i>=20&&i<41||i===15||i===16||i===47||i===48)continue
  let inner=i>=44&&i<62?10.77:i<7||i>61?11.57:11.97
  wedge(a+.0009,b-.0009,inner,12.85,.819+(12.1-inner)*.14,i===2||i===60||i===51?rust:sample(skin))
  local(0,0,0,(a+b)/2,()=>{
   for(let j=0;j<4;j++)box(j%2?steel:dark,.317-j*.154,.77,12.563,.105,.03,.174,.14)
   if(i%4===0)chrome(.08,.845,12.251,.51,.094,.354)
   if(i%3===0)box(iron,-.467,.839,12.11,.029,.057,.781,.14)
  })
 }
 // Fork beds, transverse loading well and weathered leading lips
 for(let s of signs){
  box(iron,s*4.42,-.665,-8.397,5.83,.64,2.37)
  box(iron,s*5.063,-.16,-9.61,7.323,1.61,.25)
  box(steel,s*5.063,.723,-9.54,7.323,.122,.108)
  for(let j=0;j<17;j++){
   let x=s*(1.71+j*.418)
   box(dark,x,.187,-9.371,.345,1.183,.11)
   box(ash,x,.808,-9.54,.327,.03,.11)
  }
  for(let k=0;k<3;k++){
   line(pipes[1+k],[s*1.387,.11+k*.251,-13.03],[s*1.387,.11+k*.251,-21.77],.069)
   for(let j=0;j<9;j++)box(steel,s*1.316,.11+k*.251,-13.5-j*.99,.062,.16,.072)
  }
  for(let j=0;j<8;j++)box(ash,s*1.912,1.455-j*.068,-11.208-j*1.236,.068,.06,1.194,-.056)
  line(iron,[s*2.61,.748,-21.812],[s*5.71,1.118,-15.12],.058)
  box(iron,s*1.472,.13,-10.91,.21,2.168,4.853)
  box(ash,s*1.472,1.241,-10.91,.245,.113,4.853)
  box(white,s*1.368,1.279,-10.71,.066,.104,4.42)
 }
 box(dark,0,-.663,-10.98,2.93,.78,4.54)
 box(steel,0,.186,-13.09,2.88,1.832,.205)
 for(let j=-3;j<=3;j++){
  tank(j*.368,.486,-11.774,.129,1.975,j%2?steel:iron,pi/2)
  line(ash,[j*.368,.755,-12.726],[j*.368,.755,-10.921],.032)
 }
 for(let j=0;j<8;j++)box(iron,0,-.136,-10.533+j*.31,2.74,.118,.283)
 for(let s of signs)box(brass,s*1.052,-.063,-9.517,.05,.058,2.367)
 finish('01 · Keel, mandibles and lift')
 // Padded pressure tubes. The exposed edge is a cut through the lining,
 // ribbed backing, conduits and outer pressure skin.
 function jamb(){
  for(let i=-8;i<=8;i++){
   let u=i*pi/16

   local(0,.265,0,0,()=>{
    box(iron,0,1.37,0,.283,.245,.232)
    box(i%3?steel:ash,0,1.51,0,.255,.057,.215)
    box(black,0,1.267,0,.259,.069,.148)
    for(let s of signs)box(steel,0,1.367,.116*s,.138,.091,.021)
   },0,u)
  }
  for(let s of signs){
   box(iron,s*1.361,-.344,0,.257,1.246,.223)
   box(ash,s*1.242,-.33,0,.053,1.248,.115)
   box(ivory,s*1.198,-.357,0,.021,.663,.067,0,0,0,true)
  }
 }
 function tunnel(len,k=0,open=1,roof=false){
  const f=x=>len+k*x
  box(0x484443,0,-.969,0,2.634,.074,len+.128)
  for(let s of signs){
   if(s===open&&!roof){
    box(iron,s*1.197,-.851,0,.227,.25,f(s*1.17))
    box(steel,s*1.186,-.724,0,.206,.04,f(s*1.17))
    box(ivory,s*.981,-.938,0,.049,.027,f(s*.971),0,0,0,true)
    continue
   }
   let c=s<0?0xc8ae8c:0xdbc19c
   let w=f(s*1.362),split=Math.ceil(w/.148)
   box(black,s*.913,-.928,0,.259,.07,w)
   for(let j=0;j<split;j++)box(ivory,s*.909,-.88,(j+.5-split/2)*f(s*.912)/split,.167,.022,f(s*.912)/split*.65,0,0,0,true)
   for(let j=-3;j<=(roof?6:2);j++){
    let t=j*.246
    local(0,.244,0,0,()=>{
     const span=f(s*1.38*cos(t))
     box(black,s*1.406,0,0,.275,.39,span+.047)
     box(iron,s*1.53,0,0,.093,.383,span+.062)
     box(j%2?steel:dark,s*1.598,.103,0,.059,.124,span)
     add(cushion,j===-3?0x958067:c,s*1.281,0,0,.187,.319,span-.043)
     for(let q of signs)box(j===2?ash:brass,s*1.189,.119*q,0,.014,.012,span-.128)
    },0,s*t)
   }
   if(!roof){
    for(let j=0;j<3;j++)box([black,steel,iron][j],s*(.964+j*.157),1.079,0,.143,.056,w+.012)
    box(ash,s*.889,1.105,0,.029,.021,w)
   }
   box(iron,1.414*s,-.384,0,.271,1.16,w)
   box(iron,1.28*s,.086,-w*.459,.176,1.694,.068)
   box(steel,1.19*s,.134,-w*.459,.048,1.495,.035)
  }
 }
 const radius=5.716,N=38,gap=tau/N
 for(let i=-14;i<=13;i++){
  const a=i*gap
  if(i>=-4&&i<4)continue
  const roof=i===5||i===-7||i===-8
  local(sin(a)*radius,0,cos(a)*radius,a+pi/2,()=>{
   tunnel(radius*gap,-gap,(i>=4&&i<=11)||abs(i+9.5)<1?-1:0,roof)
   if([-13,-9,-5,4,6,9,12].includes(i))local(0,0,-radius*gap*.5,0,()=>jamb())
  })
 }
 function passage(x,z,x1,z1,roof=false){
  const angle=Math.atan2(x1-x,z1-z),d=hypot(x1-x,z1-z),n=Math.round(d/.947)
  local(x,0,z,angle,()=>{
   for(let j=0;j<n;j++)local(0,0,(j+.5)*d/n,0,()=>tunnel(d/n,0,x>0?-1:0,roof&&j===1))
   for(let j of [0,n])local(0,0,j*d/n,0,()=>jamb())
  })
 }
 passage(4.66,-3.58,10.96,-8.412)
 for(let s of signs){
  passage(s*6.865,0,s*11.938,0,true)
  local(0,0,0,s*pi/2,()=>{
   for(let j=0;j<2;j++)for(let k=-6;k<=6;k++){
    local(0,0,0,0,()=>{
     box(sample(skin),0,1.596,11.804+j*.671,.369,.13,.642)
     if(k%3===0)box(steel,0,1.677,11.804+j*.671,.088,.043,.241)
    },0,k*.217)
   }
   for(let j=0;j<12;j++)local(0,0,0,0,()=>{
    box(ash,0,1.051,3.237+10.56,.204,.154,.096)
    box(steel,0,.789,13.81,.059,.506,.091)
    box(iron,0,.348,13.847,.143,.061,.126)
   },0,j*pi/6)
   for(let r of [.238,.634,1.063])ring(0,0,13.819,r,.039,ash,0)
   for(let j=0;j<6;j++){
    box(iron,0,.003,13.846,1.57,.065,.056,0,0,j*pi/6+.153)
   }
  })
 }
 finish('02 · Ring and access tunnels')
 // Cockpit. Split longitudinally through the glazed collar and liner.
 local(11.015,0,-10.128,0,()=>{
  box(black,0,-1.212,-1.164,2.646,.46,6.337)
  box(dark,0,-.991,-1.164,2.504,.07,6.237)
  for(let j=0;j<26;j++){
   let t=(j-12.5)*pi/22
   local(0,0,0,0,()=>{
    for(let k=0;k<3;k++){
     box(sample(skin),0,-1.691,-1.561+k*1.444,.24,.173,1.413)
     box(iron,0,-1.561,-1.561+k*1.444,.235,.123,1.435)
     box(j%4?steel:dark,0,-1.788,-1.94+k*1.444,.095,.029,.242)
    }
    box(iron,0,-1.383,-3.439,.238,.231,2.62,-.224)
    box(j%7?linen:steel,0,-1.551,-3.437,.235,.152,2.61,-.224)
    for(let k=0;k<3;k++)box(ash,0,-1.423-.229*k,-4.431+k,.221,.079,.09,-.224)
   },0,t)
  }
  for(let s of signs){
   box(iron,s*1.623,.51,-.182,.214,.12,4.22)
   for(let j=0;j<11;j++)box(steel,s*1.623,.58,-2.069+j*.38,.173,.043,.329)
   for(let k=0;k<2;k++){
    local(s*1.363,-.012,-1.189+k*1.678,-s*pi/2,()=>panel(0,0,0,1.422,.728))
    local(s*(k?.79:.64),-.992,-2.557+k*1.405,0,()=>{
     disc(steel,0,.224,0,.167,.435)
     add(cushion,k?0x474039:0x896d50,0,.48,0,.698,.167,.671)
     add(cushion,k?0x363332:0xa18b71,0,.853,.353,.674,.856,.184,.119)
     add(cushion,iron,0,1.287,.398,.457,.21,.235)
     for(let a of signs)box(black,a*.369,.688,0,.067,.112,.48)
    })
   }
   for(let j=0;j<8;j++)box(j%2?iron:ash,s*1.4,-.144+j*.117,1.873,.344,.091,.249)
  }
  box(black,0,-.525,-3.677,2.341,1.029,.904)
  local(0,.046,-3.615,0,()=>panel(0,0,0,2.396,.953),-1.197)
  for(let j=-6;j<=6;j++)box(j%4?steel:gold,j*.169,.145,-4.303,.12,.037,.134)
 })
 finish('03 · Flight deck')
 // Service partitions have visible cross sections with a broad cap rail,
 // outer raceways, inset closures and longitudinal conduits.
 function wall(x,z,x1,z1,h=2.09,side=1){
  const a=Math.atan2(z-z1,x1-x),w=hypot(x1-x,z1-z)
  local((x+x1)/2,-1,(z+z1)/2,a,()=>{
   box(black,0,h*.5,0,w,h,.191)
   for(let s of signs){
    box(steel,0,h+.021,s*.085,w+.032,.044,.051)
    box(iron,0,h-.127,s*.103,w,.068,.059)
    box(ash,0,.19,s*.125,w,.074,.053)
   }
   const n=Math.ceil(w/.971),l=w/n
   for(let j=0;j<n;j++){
    let u=l*(j+.5-n*.5)
    box(steel,u-l*.44,h*.5,.123*side,.087,h,.107)
    box(iron,u,h*.518,.122*side,l*.734,h*.756,.063)
    box(dark,u,h*.51,.154*side,l*.579,h*.652,.031)
    for(let k=0;k<3;k++)box(steel,u,h*.31+.055*k,.172*side,l*.355,.023,.021)
    for(let k=0;k<3;k++)box(k===1?steel:iron,u,h-.309-k*.124,-side*.131,l+.012,.078,.081)
    box(steel,u,h-.416,side*-.191,.071,.452,.061)
    box(ash,u,h+.027,0,.081,.03,.159)
   }
  })
 }
 // Main hold and chess niche. Share all upholstery segments and table geometry.
 const transform=new T.Matrix4().makeRotationY(-.81).setPosition(1.739,-.986,-4.334)
 transform.multiply(new T.Matrix4().makeTranslation(2.45,-.108,-.62))
 insert(banquette.map(a=>({...a,mat:transform.clone().multiply(a.mat)})))
 deck(-.508,-4.91,5.39,4.67,-.99,0xa8a6ac)
 wall(-2.61,-5.91,-2.61,-8.38,2.35)
 wall(-2.61,-8.38,-1.342,-8.38)
 wall(1.391,-8.38,4.474,-8.38,1.896)
 wall(4.474,-8.38,4.474,-5.927,1.895)
 wall(4.474,-5.927,2.962,-5.927,1.748)
 wall(-2.61,-5.91,-4.855,-3.953,1.957)
 wall(-3.537,-2.276,-2.063,-1.078,1.745)
 for(let i=0;i<3;i++){
  local(-2.273,-.95,-4.973-i*.869,pi/2,()=>{
   box(steel,0,.462,0,.826,.896,.684)
   for(let j=0;j<3;j++){
    box(iron,0,.28+.243*j,.356,.72,.211,.047)
    box(ash,0,.3+.243*j,.402,.26,.038,.064)
   }
   box(linen,0,.946,.139,.878,.067,.857)
   local(0,1.395,-.05,0,()=>panel(0,0,0,.799,.53),-.32)
   box(iron,0,1.862,0,.851,.228,.428)
   box(ivory,0,1.747,.126,.556,.029,.046,0,0,0,true)
  })
 }
 for(let i=0;i<4;i++)crate(1.807+i*.694,-.956,-7.8,.614,.688,.634,i%2?0x8d7653:steel)
 for(let x of [3.67,4.03])tank(x,-.15,-6.64,.172,1.342,steel)
 // A standing crew member provides scale in the main hold.
 const pilot=walker.clone();pilot.position.set(-.95,-.956,-5.79);pilot.rotation.y=1.711;pilot.name='Crew';root.add(pilot)
 point(.16,1.09,-4.914,0xffcc94,3.76,4.39)
 finish('04 · Lounge and workbench')
 // Exposed access drum. An arc of the upper shell remains over the far side.
 disc(iron,0,-.92,0,2.305,.132)
 for(let k=0;k<36;k++){
  const a=k*tau/36
  if(k>=1&&k<12||k>=16&&k<20)continue
  local(0,0,0,a,()=>{
   box(iron,0,.461,2.134,.401,2.735,.175)
   box(black,0,.526,1.996,.343,2.167,.128)
   box(steel,0,1.489,2.184,.394,.211,.213)
   box(k%4?dark:steel,0,.407,2.247,.377,1.858,.077)
   for(let j=0;j<5;j++)box(k%3?steel:brass,0,-.191+j*.183,2.299,.226,.062,.085)
   if(k%3===1)box(ivory,0,1.327,1.899,.297,.054,.043,0,0,0,true)
  })

 }
 for(let r of [1.47,1.64,1.88,2.19]){
  ring(0,-.811,0,r,.047,ash)
  ring(0,-.688,0,r,.053,iron)
 }
 for(let y of [-.475,-.379,1.784,1.871]){
  add(new T.TorusGeometry(2.193,.076,7,56,3.965),y>1?ash:iron,0,y,0,1,1,1,-pi/2,-.534)
 }
 for(let s of signs){
  line(ash,[s*.309,-.889,-.722],[s*.309,2.11,-.722],.054)
  tank(s*1.112,.331,.338,.272,1.894,iron)
  box(dark,s*.761,1.659,-.319,.408,.314,1.918)
  for(let i=0;i<3;i++)line(i?iron:steel,[s*(.614+i*.123),1.847,-1.243],[s*(.614+i*.123),1.847,.546],.066)
 }
 for(let j=0;j<10;j++)box(steel,0,-.782+j*.284,-.712,.602,.056,.071)
 disc(black,0,.192,-.314,.375,1.885)
 for(let i=0;i<6;i++)disc(i%2?brass:steel,0,-.366+i*.292,-.31,.421,.084)
 local(0,.8,1.089,0,()=>panel(0,0,0,1.122,.622),-.52)
 
 // Low-profile rectangular array on a turning pedestal, matching this reference variant.
 local(-6.446,0,-4.993,.025,()=>{
  disc(dark,0,.047,0,1.299,1.864)
  for(let i=0;i<5;i++)disc(i%2?steel:iron,0,1.088+i*.097,0,1.322-.087*i,.113)
  for(let s of signs){
   line(iron,[s*.732,1.381,.21],[s*.613,2.468,0],.125)
   line(ash,[s*.734,1.391,-.405],[s*.623,2.346,0],.083)
  }
  local(0,2.448,0,0,()=>{
   box(iron,0,0,0,2.977,1.328,.144)
   for(let j=0;j<9;j++){
    box(j%2?steel:ash,(j-4)*.323,0,-.09,.308,1.252,.061)
    box(dark,(j-4)*.323,0,.097,.296,1.215,.061)
   }
   for(let s of signs)box(ash,0,.656*s,0,2.933,.079,.207)
   for(let s of signs)line(steel,[1.303*s,-.569,.124],[0,.136,.33],.041)
  },-.37)
 })
 finish('05 · Central access and receiver')
 // Aft machinery. Two bays are exposed below the four remaining grilles.
 function fan(x,z){
  let y=2.347-.134*z
  local(x,y,z,0,()=>{
   disc(black,0,0,0,1.341,.358)
   disc(pitch,0,.188,0,1.148,.108)
   for(let j=0;j<36;j++)local(0,0,0,tau*j/36,()=>{
    box(j%3?iron:steel,0,-.077,1.323,.18,.366,.064)
    if(j%2===0)box(ash,0,.32,1.192,.053,.052,.071)
   })
   for(let [r,c] of [[1.28,ash],[1.185,iron],[1.094,steel]])ring(0,.266,0,r,.055,c)
   for(let j=0;j<2;j++)for(let i=-9;i<=9;i++){
    let d=i*.11
    local(0,0,0,j*pi/2,()=>box(j?0x272529:0x363636,d,.269+j*.018,0,i%3?.016:.041,.022,2*Math.sqrt(1.127-d*d)))
   }
   for(let j=0;j<3;j++)box(iron,0,.322,j*.595-.595,2*Math.sqrt(1.096-(j*.595-.595)**2),.021,.033)
  },.134)
 }
 for(let i=0;i<4;i++)for(let j=0;j<5;j++){
  let x=-4.23+i*1.431,z=2.932+j*1.271
  const p=(x,z)=>[x,2.296-.134*z,z]
  plate([p(x,z),p(x+1.413,z),p(x+1.413,z+1.244),p(x,z+1.244)],.29,sample(skin))
  if(j%2===0)chrome(x+.17,2.347-.134*z,z+.224,.376,.164,.413)
 }
 for(let x of [-2.824,.041])for(let z of [4.569,7.476]){
  tank(x,-.085,z,1.17,2.08,iron)
  fan(x,z)
 }
 for(let x of [-4.356,-1.413,1.524])for(let j=0;j<3;j++){
  let z=3.076+j*2.937
  local(x,2.373-.134*z,z,0,()=>{
   chrome(0,0,0,.447,.136,.436)
   for(let s of signs)box(steel,s*.188,0,0,.046,.061,1.529)
  },.135)
 }
 for(let j=0;j<2;j++){
  const z=4.497+j*2.931
  local(2.657,0,z,0,()=>{
   disc(iron,0,-.197,0,1.225,1.564)
   disc(copper,0,.626,0,1.108,.183)
   for(let k=0;k<12;k++)local(0,0,0,k*pi/6,()=>{
    box(iron,0,.197,1.103,.491,1.736,.225)
    box(steel,0,.872,1.147,.221,.264,.262)
    box(k%3?0xe8830b:0xffc031,0,.86,.88,.427,.327,.322,0,0,0,true)
    box(gold,0,1.042,.865,.197,.039,.232,0,0,0,true)
    if(k%3===0)box(iron,0,1.134,.928,.077,.126,.679)
   })
   disc(black,0,.826,0,.738,.178)
   ring(0,.905,0,.557,.053,copper)
   disc(iron,0,.961,0,.427,.142)
   ring(0,1.077,0,.298,.062,brass)
  })
  point(2.786,1.516,z,0xff8107,4.02,2.81)
 }
 for(let j=0;j<8;j++){
  const i=j*.128,x=-5.351-i
  piping(pipes[j%6],[[x,-.499,.556],[x,1.139,1.21],[x+.523,1.69,2.82],[x+.789,1.493,4.96],[x+.188,1.237,6.291],[x,.544,7.2]],.064)
  piping(j%3?iron:brass,[[1.51,.26,1.289],[2.593+i,.68,1.833],[3.853+i,1.058,3.891],[4.045+i,.602,6.392],[3.764+i,.376,8.441],[3.437+i,-.428,10.561]],.063)
  for(let z of [3.961,5.231,6.62,8.34])box(steel,4.112+i,1.071-(z-3.96)*.16,z,.143,.202,.078)
 }
 // Blue heat exchanger, split heat sinks and vector vanes behind the feeds
 local(-4.669,.44,7.865,-.364,()=>{
  box(iron,0,-.568,0,2.525,1.56,3.611)
  box(black,0,.266,0,2.212,.188,3.326)
  for(let i=0;i<16;i++){
   box(blue,-.01,.53,(i-7.5)*.142,1.566,.106,.096,0,0,0,true)
   box(i%3?iron:steel,0,.599,(i-7.5)*.142,1.46,.034,.042)
  }
  for(let s of signs){
   box(steel,s*.851,.551,0,.12,.172,2.423)
   for(let j=0;j<6;j++)box(iron,s*1.05,.456,j*.407-1.004,.282,.475,.342)
  }
  for(let j=0;j<5;j++)tank(.354*j-.714,.478,-1.471,.134,.888,iron)
 })
 point(7.885,.227,-5.722,0xffd292,3.695,4.673)
 point(4.689,.412,2.193,0xffd192,2.895,3.686)
 point(-4.569,1.541,7.881,0x75c9ff,4.219,3.622)
 for(let k=-7;k<=6;k++)local(0,0,0,k*.092,()=>{
  let z=10.308+rand()*.369
  box(black,0,-.072,z,.935,1.236,2.431)
  const c=k%4===0?rust:sample(skin)
  for(let n=0;n<3;n++)tank((n-1)*.264,.578,z-.5,.109,1.517,n===1?brass:iron,pi/2)
  chrome(0,.704,z-.543,.575,.298,.513)
  for(let s of signs){
   line(ash,[.412*s,.731,z-1.175],[.412*s,.618,z+1.289],.042)
   line(iron,[.302*s,.846,z-.903],[.302*s,.743,z+.637],.052)
   box(steel,.29*s,.813,z-.344,.162,.128,.158)
  }
  if(k%3!==0){
   box(c,0,.849,z+.646,.889,.198,1.273,.146)
   for(let j=0;j<6;j++)box(iron,(j-2.5)*.133,.976,z+.547,.064,.052,.837,.146)
  }else{
   box(black,0,.634,z+.776,.827,.166,.671)
   for(let j=0;j<4;j++)box(0xc4ecff,(j-1.5)*.181,.719,z+.731,.165,.052,.52,0,0,0,true)
  }
 })
 for(let s of signs){
  for(let j=0;j<3;j++)local(0,0,0,s*(.58+.073*j),()=>{
   tank(0,-.19,9.042,.276,2.12,iron,pi/2)
   for(let k=-2;k<=2;k++)box(steel,0,.132,8.9+k*.299,.649,.128,.156)
  })
 }
 finish('06 · Heat exchangers and propulsion plant')
 // Port-side living quarters. A bed alcove, fold-out counter, basin, cabinets and lockers.
 wall(-10.195,1.62,-8.825,5.451,2.167,-1)
 wall(-8.825,5.451,-7.921,6.295,1.735)
 wall(-7.921,6.295,-6.425,5.511,1.735)
 wall(-6.425,5.511,-6.613,3.073,1.528)
 wall(-10.195,1.62,-7.488,1.62)
 deck(-8.376,3.369,2.817,3.268,-.851)
 local(-9.116,-.837,3.864,.344,()=>{
  box(iron,0,.278,0,1.242,.535,2.495)
  for(let j=-3;j<=3;j++){
   add(cushion,0xc4ad84,0,.631,j*.336,1.142,.212,.32)
   box(ash,.593,.552,j*.336,.052,.145,.302)
  }
  for(let s of signs){
   box(steel,0,.514,s*1.287,1.28,1.025,.102)
   box(black,0,1.013,s*1.287,1.243,.089,.11)
   line(ash,[.548,.862,s*.799],[.548,.862,s*1.234],.027)
  }
  add(cushion,linen,0,.782,-.928,.951,.174,.481)
  box(black,-.468,1.325,-.25,.257,.167,1.597)
  box(ivory,-.39,1.236,-.25,.093,.04,1.352,0,0,0,true)
 })
 for(let j=0;j<3;j++){
  let x=-9.585+j*.739
  box(steel,x,-.391,2.214,.71,.936,.81)
  for(let k=0;k<3;k++){
   box(iron,x,-.674+.265*k,2.628,.65,.235,.058)
   box(ash,x,-.641+.265*k,2.668,.251,.054,.054)
  }
  box(linen,x,.095,2.192,.718,.105,.907)
  box(ash,x,.868,1.955,.704,.509,.431)
  box(iron,x,.855,2.193,.627,.352,.061)
  box(ivory,x,.583,2.127,.566,.029,.037,0,0,0,true)
 }
 disc(black,-8.772,.156,2.251,.279,.02)
 ring(-8.772,.161,2.251,.263,.023,steel)
 piping(steel,[[-8.773,.142,1.965],[-8.773,.427,1.965],[-8.773,.434,2.195],[-8.773,.358,2.241]],.027)
 for(let j=0;j<3;j++)tank(-8.127+j*.169,.262,2.12,.068,.176,j?ash:iron)
 for(let j=0;j<3;j++)add(cushion,0xc7b38e,-6.863,-.28,3.733+.474*j,1.016,.254,.454)
 for(let j=0;j<3;j++)tank(-10.563+j*.253,-.281,1.975+j*.645,.29,1.057,steel)
 point(-8.341,.965,3.621,0xffd496,3.89,3.716)
 // Port equipment spaces and data trunk
 wall(-7.756,-1.672,-10.941,-1.672,1.96)
 wall(-7.861,-1.743,-7.401,-6.641,1.957,-1)
 wall(-7.436,-6.668,-2.594,-6.711,1.876,-1)
 for(let j=0;j<6;j++){
  let z=-2.546-j*.681
  local(-10.449+.244*j,0,z,pi/2,()=>{
   box(iron,0,-.21,0,.646,1.608,.818)
   chrome(0,.715,0,.622,.245,.801)
   for(let i=0;i<6;i++){
    box(steel,0,-.711+.207*i,.415,.543,.145,.082)
    box(i%3?black:brass,0,-.692+.207*i,.468,.42,.076,.044)
   }
  })
 }
 for(let j=0;j<5;j++){
  let x=-9.49+j*.174
  piping(pipes[j],[[x,-.694,-2.41],[x,.846,-2.69],[x+.147,1.016,-4.312],[x+.89,.946,-5.682],[x+1.813,.233,-6.629]],.073)
 }
 for(let s of [-1])for(let j=0;j<4;j++){
  let x=s*(2.578+j*.968)
  crate(x,-.317,-8.822,.884,.797,.834,s>0?0x706756:0x64554d)
  if(j===1||j===2)crate(x,-.317,-7.848,.843,.776,.817,iron)
 }
 for(let j=0;j<4;j++){
  const x=-7.321+j*.636
  tank(x,-.022,-7.385,.287,1.417,j%2?steel:brass)
  tank(x,.061,-8.212,.284,1.41,iron)
 }
 finish('07 · Bunks, galley and port systems')
 // Starboard cargo bay and boarding vestibule
 wall(4.723,-6.706,4.681,-9.512,2.079,-1)
 wall(4.632,-6.706,6.303,-7.31,1.498)
 wall(6.303,-7.31,8.405,-9.162,1.504)
 for(let j=0;j<2;j++){
  local(5.304+j*.888,0,-8.597,j*.131,()=>{
   crate(0,-.327,0,.934,.782,1.044,j%2?steel:0x655443)
   if(j===0)crate(0,.536,0,.795,.531,.976,iron)
  })
 }
 local(5.389,-.333,-7.551,.253,()=>crate(0,0,0,1.021,.783,.669,0x8a8174))
 wall(10.849,-1.637,7.537,-1.637,1.688)
 wall(7.537,-1.637,6.876,-3.058,1.838)
 wall(6.876,-3.058,9.457,-4.984,1.615)
 for(let j=0;j<4;j++){
  const x=7.91+j*.645,z=-2.802-j*.502
  tank(x,-.378,z,.298,1.491,j%2?iron:ash,pi/2)
  for(let k=0;k<2;k++){
   tank(x+.207*k,-.018,z,.097,1.378,steel,pi/2)
   piping(k?iron:brass,[[x+.197*k,-.573,z+.847],[x+.197*k,.127,z+.617],[x+.167*k,.185,z-.577],[x+.16*k,-.241,z-.843]],.041)
  }
 }
 for(let j=0;j<4;j++)chrome(9.142+j*.384,.118,-2.123,.373,.578,.787)
 wall(10.858,1.746,7.392,1.746,1.949)
 wall(7.392,1.746,6.45,3.525,1.697)
 wall(6.45,3.525,5.986,6.867,1.216)
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){
  local(6.846+k*1.321,0,4.382+j*1.137,k*.143-j*.076,()=>{
   crate(0,-.842,0,1.223,.802,.979,(j+k)%2?0x554d46:0x786c55)
   if(!j)crate(0,.016,0,1.094,.719,.87,iron)
  })
 }
 for(let j=0;j<3;j++)tank(9.398,.02,4.61+j*.632,.275,1.571,j%2?ash:iron)
 // The ramp extends past the cut lip.
 local(9.041,-.702,2.964,1.257,()=>{
  for(let i=0;i<13;i++){
   box(i%2?iron:dark,0,-i*.124,i*.391,2.138,.145,.397,.31)
   for(let s of signs)box(i%4===0?brass:steel,s*.932,.074-i*.124,i*.391,.151,.03,.378,.31)
  }
  for(let s of signs){
   line(steel,[s*1.145,.06,-.11],[s*1.145,-1.562,4.88],.083)
   line(iron,[s*1.147,1.167,1.125],[s*1.147,-1.183,4.369],.066)
  }
 })
 for(let k=0;k<7;k++){
  let a=.538+k*.087
  local(0,0,0,a,()=>{
   chrome(0,-.308,10.368,.876,.836,1.961)
   tank(0,.22,10.274,.126,1.428,black,pi/2)
   for(let j=0;j<5;j++)box(j%3?iron:steel,0,.45,9.68+j*.233,.661,.143,.103)
  })
 }
 finish('08 · Starboard freight and boarding ramp')
 // Section through the exposed rotary bearing above the access trunk.
 for(let i=0;i<14;i++){
  let a=(i+4.86)*pi/9
  if(i===4||i===5)continue
  wedge(a-.171,a+.171,1.06,2.279,2.224,i===10?rust:sample(skin),.157,.126)
  local(0,0,0,a,()=>{
   for(let s of signs)box(steel,s*.158,2.162,1.683,.034,.052,.535,.124)
   if(i%3===0)chrome(0,2.181,1.518,.346,.122,.496)
   box(iron,0,2.026,2.232,.127,.081,.171)
  })
 }
 for(let r of [1.036,1.174,1.89])add(new T.TorusGeometry(r,.047,7,42,4.817),r>1.8?iron:ash,0,r>1.8?2.128:2.249,0,1,1,1,-pi/2,1.805)
 disc(dark,0,2.162,0,.919,.132)
 for(let s of signs){
  for(let i=0;i<3;i++)tank(s*(.714+i*.174),1.593,.671,.073,1.172,i===0?brass:iron,pi/2)
  for(let i=0;i<2;i++){
   let x=s*(.34+i*.197)
   piping(i?steel:iron,[[x,2.356,-.426],[x,2.482,.057],[x,2.423,.715],[x,2.109,1.075],[x,1.792,1.289]],.067)
  }
 }
 for(let j=0;j<5;j++)local(0,0,0,j*.257+.122,()=>{
  tank(0,1.866,1.598,.181,.264,iron)
  ring(0,2.034,1.598,.151,.028,steel)
 })
 chrome(-.152,2.309,.107,.746,.203,.793)
 for(let j=0;j<5;j++)box(ash,-.488+j*.209,2.151,-.993,.082,.26,.469)
 for(let i=0;i<3;i++)piping(i===0?brass:black,[[-2.71,1.21,-.729+i*.19],[-2.131,1.941,-.79+i*.19],[-1.718,2.361,-.817+i*.19],[-1.223,2.396,-.913+i*.19],[-.486,2.429,-.579+i*.19]],.072)
 finish('09 · Bearing and service connections')
 // Control consoles and seal between the curved flight deck and its passage.
 local(11.015,0,-10.128,0,()=>{
  box(black,0,-.241,-4.59,2.141,1.867,.123)
  for(let s of signs){
   line(iron,[1.614*s,.413,-2.24],[1.035*s,.617,-4.601],.106)
   line(ash,[1.614*s,.506,-2.24],[1.035*s,.706,-4.601],.034)
   for(let j=0;j<4;j++)box(iron,s*(1.516-.143*j),.221+j*.045,-2.68-.57*j,.188,.443,.512,0,s*.239)
  }
  for(let k=-6;k<=6;k++)local(0,0,-4.544,0,()=>{
   box(iron,0,-.966,0,.318,.144,.147)
   box(steel,0,-.867,.087,.247,.094,.059)
   box(ash,0,-.794,.121,.054,.218,.07)
  },0,k*pi/10)
  disc(pitch,0,-.072,-4.487,.534,.136,pi/2)
  ring(0,-.072,-4.394,.541,.066,iron,0)
  for(let s of signs){
   line(black,[s*.547,-.073,-4.39],[s*.946,.692,-4.373],.056)
   box(iron,.792*s,.012,-4.226,.37,.717,.319)
   for(let j=0;j<4;j++)box(steel,.792*s,.249-j*.131,-4.045,.272,.069,.107)
   box(black,1.08*s,-.061,-3.563,.167,.855,.846)
   box(steel,1.08*s,.378,-3.563,.177,.046,.849)
   for(let j=0;j<7;j++)box(j%3?iron:brass,1.08*s,.421,-3.856+.102*j,.147,.052,.065)
   line(black,[.577*s,-.593,-3.128],[.577*s,-.018,-3.05],.056)
   box(steel,.577*s,.004,-3.05,.335,.082,.081)
   for(let k=0;k<3;k++)box(dark,s*1.642,.404,-3.383+.524*k,.195,.072,.324)
  }
  box(iron,0,-.665,-2.657,.388,.572,1.397)
  for(let j=0;j<8;j++){
   box(black,0,-.34,-2.219-j*.138,.352,.073,.112)
   box(j%3?ash:gold,.094,-.299,-2.219-j*.138,.067,.028,.061)
  }
  box(iron,1.045,-.561,2.052,1.221,1.289,.222)
  box(black,-.15,-.962,1.93,1.627,.24,1.096)
  for(let j=0;j<4;j++)box(ash,1.068,-.29-.137*j,2.179,.917,.051,.053)
  box(ash,.919,.113,2.057,1.13,.064,.299)
 })
 // Curved support frame below the dog-leg
 const dog=(x,z,y=-1.17)=>[x,y,z]
 plate([dog(7.46,-6.65),dog(9.622,-9.212),dog(12.692,-8.262),dog(11.482,-6.99),dog(9.621,-5.421)],.479,iron)
 line(ash,[9.621,-1.179,-5.421],[11.482,-1.179,-6.99],.112)
 line(ash,[11.482,-1.179,-6.99],[12.692,-1.179,-8.262],.112)
 for(let j=0;j<4;j++){
  const i=j*.138
  piping(j%2?iron:ash,[[10.209,-.906,-4.859-i],[10.693,-.921,-5.715-i],[11.243,-.993,-6.617-i],[11.942,-1.113,-7.951-i]],.048)
 }
 // Cabling looms and pipe flanges collected below the engine deck.
 for(let i=0;i<4;i++){
  let dx=i*.22
  piping(i%2?brass:steel,[[-6.015+dx,.245,8.196],[-6.338+dx,.334,7.697],[-6.185+dx,.811,6.549],[-5.992+dx,1.319,5.473],[-5.323+dx,1.524,4.283]],.066)
 }
 for(let j=0;j<9;j++){
  let z=2.783+j*.402
  let x=-5.046-.196*max(0,z-4.2)
  box(iron,x,1.724-(z-2.783)*.104,z,1.119,.087,.073,.12)
  box(ash,x,1.774-(z-2.783)*.104,z,.938,.036,.042,.12)
 }
 for(let j=0;j<14;j++){
  let x=-4.293+j*.433
  local(x,1.079,9.528,0,()=>{
   box(iron,0,0,0,.398,.182,.487)
   for(let k=0;k<4;k++)box(steel,.074*(k-1.5),.124,0,.043,.122,.432)
   box(ash,0,.181,0,.359,.037,.077)
  },.139)
 }
 for(let s of signs)for(let j=0;j<8;j++){
  const y=.338+j*.116
  line(j%2?steel:iron,[s*1.409,y,-12.68],[s*1.412,y,-9.13],.034)
 }
 // Heat ducts visible below the forward starboard upper plating.
 // Offset forward access trench. Bundled hoses span three removed armour panels.
 for(let j=0;j<3;j++){
  const z=10.386+j*1.78,w=1.49+(22-z)*.473,x=1.46+w*.836
  local(x,.134,-z,.393,()=>{
   box(black,0,-.13,0,w*.331,.51,2.024)
   for(let s of signs){
    box(steel,s*w*.145,.291,0,.061,.843,1.997,-.048)
    box(ash,s*w*.145,.742,0,.09,.062,2.041,-.048)
    for(let k=0;k<7;k++)box(iron,s*w*.146,.798,k*.256-.781,.143,.052,.139,-.048)
   }
   for(let k=0;k<4;k++){
    const r=(k-1.5)*w*.066
    tank(r,.285,0,.098,1.678,k%2?steel:brass,pi/2)
    for(let a of signs)box(iron,r,.341,a*.641,.263,.162,.082)
   }
   chrome(.115,.314,-.314,.529,.341,.645)
   tank(-.114,.416,.372,.214,.351,iron)
  })
 }
 for(let j=0;j<4;j++){
  let d=j*.134
  piping(j%3?steel:brass,[[7.946-d,.103,-9.677],[7.37-d,.967,-10.432],[6.74-d,.882,-11.645],[6.143-d,.783,-13.07],[5.673-d,.746,-14.199],[5.11-d,.545,-14.759]],.052)
 }
 for(let s of signs){
  // The pale frame around the mandibles sits proud of the worn plates.
  for(let j=0;j<6;j++){
   let z=10.43+j*1.75,y=1.661-(z-6)*.056
   local(s*1.696,y,-z,0,()=>{
    box(iron,0,0,0,.109,.029,1.793)
    box(ash,0,.031,0,.049,.04,1.721)
    box(dark,.214*s,.004,.65,.26,.044,.257)
    box(steel,.214*s,.039,.65,.206,.041,.184)
    for(let h of signs)box(iron,s*.211+h*.057,.08,.65,.025,.032,.124)
   },-.056)
  }
  for(let j=0;j<3;j++){
   let X=s*(2.335+.163*j)
   piping(j===1?iron:steel,[[X,1.481,-10.387],[X,1.281,-13.829],[X+s*.094,1.196,-14.633],[X-s*.408,1.123,-15.279]],.039)
  }
 }
 for(let i=0;i<5;i++){
  let x=-4.19-i*.281
  box(i%2?rust:0xa5422b,x,1.252,-14.042,.278,.034,.843,-.056)
 }
 for(let i=0;i<4;i++)box(ash,0,1.1,-12.989+i*.378,2.733,.114,.333,-.052)
 box(steel,0,1.172,-12.987,2.684,.111,.063)
 finish('10 · Cockpit instruments and hydraulic runs')
 study.background=new T.Color(0x080808)
 study.add(new T.HemisphereLight(0xfffaf1,0xa1a2bd,1.065))
 const sun=new T.DirectionalLight(0xfffdf5,4.35)
 sun.position.set(-16,37,-20);study.add(sun)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{near:3,far:82,left:-23,right:22,top:21,bottom:-18})
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.00016;sun.shadow.normalBias=.016;sun.shadow.radius=2
 sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
 for(let [x,y,z,c,k] of [[21,11,7,0xe0e3ff,1.33],[9,2,14,0xffdda9,.49]]){
  const l=new T.DirectionalLight(c,k)
  l.position.set(x,y,z);study.add(l)
 }
 root.traverse(o=>{
  if(!o.isMesh||o.material.isMeshBasicMaterial)return
  o.castShadow=o.receiveShadow=true
  if(o.material.map===tex.armor){
   o.material.bumpScale=.029
   o.material.roughness=.62
   o.material.metalness=.16
  }
 })
}
