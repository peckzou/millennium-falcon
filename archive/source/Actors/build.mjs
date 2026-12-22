import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend?.({target:this})}}
const {sin,cos,PI:P,pow,abs}=Math,H=P/2,sides=[-1,1],V=(...a)=>new T.Vector3(...a)
const palette={},specs=[]
function paint(n,c,m=.15,r=.38,e=0){const a=new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e,side:T.DoubleSide});a.name=n;palette[n]=a}
for(let p of [
 ['porcelain',0xe4e2d4,.21,.29],['white',0xeae8e0,.13,.23],['ivory',0xbdbeb3,.32,.36],['ceramic',0x797e82,.48,.39],['void',0x080d12,.24,.49],['seal',0x0b0b0d,.04,.68],['ink',0x151c23,.44,.29],['optic',0x06090d,.38,.085],['visor',0x051012,.55,.095],['blue',0x124196,.56,.23],['orange',0xe95c0d,.29,.32],['rust',0xa5311b,.42,.38],['steel',0xb6bdc1,.89,.24],['silver',0xe4e1d9,.94,.15],['chrome',0xaab0b9,.98,.18],['gold',0xecad43,.92,.225],['pale',0xffd578,.95,.16],['bronze',0x906023,.91,.35],['copper',0xb6653d,.7,.32],
 ['leather',0x502c20,.05,.57],['boot',0x1a1718,.09,.42],['cape',0x141319,.02,.87],['shell',0x11131b,.7,.095],['gunmetal',0x383c44,.78,.25],['linen',0xb7a182,.03,.89],['umber',0x69513b,.02,.92],['burlap',0x8a7157,.01,.87],['cloth',0x332e2b,.01,.9],['wool',0xdac8a6,.01,.98],['olive',0x89a366,0,.52],['sage',0xafc98b,0,.54],['crease',0x5a7249,0,.76],['ear',0xc29474,0,.67],['wood',0x76482c,0,.65],['iris',0x452b17,.18,.17],['yellow',0xfbc050,.2,.18,0xf9af26],['red',0xf55227,.14,.22,0xf21909],['aqua',0xaceeff,.04,.17,0x4ecbff],['mint',0x8dffca,.08,.16,0x30eeab],['plasma',0xe1ffff,.02,.12,0xb1ebff],['ion',0xffaf9a,.05,.14,0xff5049]])paint(...p)
const mount=(p,a,x=0,y=0,z=0)=>{a.position.set(x,y,z);p?.add(a);return a}
function G(p,name,...pos){const g=mount(p,new T.Group,...pos);g.name=name;return g}
const add=(p,m,g,...xyz)=>mount(p,new T.Mesh(g,palette[m]),...xyz)
const geo=new Map()
function cache(k,fn){if(!geo.has(k))geo.set(k,fn());return geo.get(k)}
function ball(p,m,x,y,z,w,h=w,d=w){const a=add(p,m,cache('ball',()=>new T.SphereGeometry(1,16,10)),x,y,z);a.scale.set(w,h,d);return a}
function box(p,m,x,y,z,w,h,d,r=.006){r=Math.min(w*.45,h*.45,d*.45,r);const a=add(p,m,cache([w,h,d,r].join(),()=>r>0?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)),x,y,z);return a}
function cyl(p,m,x,y,z,rad,len,bottom=rad,axis='y',n=16){let a=add(p,m,cache(['c',rad,bottom,len,n].join(),()=>new T.CylinderGeometry(rad,bottom,len,n)),x,y,z);if(axis==='z')a.rotation.x=H;if(axis==='x')a.rotation.z=-H;return a}
function ring(p,m,x,y,z,r,b,axis='z'){let a=add(p,m,cache(['r',r,b].join(),()=>new T.TorusGeometry(r,b,6,24)),x,y,z);if(axis==='y')a.rotation.x=H;if(axis==='x')a.rotation.y=H;return a}
function wire(p,m,r,...points){const a=points.map(x=>V(...x));return add(p,m,new T.TubeGeometry(new T.CatmullRomCurve3(a),Math.max(8,a.length*4),r,8,false))}
function rod(p,m,r,a,b,r2=r){let d=V(...b).sub(V(...a)),o=cyl(p,m,...V(...a).lerp(V(...b),.5).toArray(),r2,d.length(),r,'y',16);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function grid(p,m,w,h,fn){let vert=[],idx=[],uv=[]
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){vert.push(...fn(i/w,j/h,i,j));uv.push(i/w,j/h);let k=i+j*(w+1);if(i*j)idx.push(k-w-2,k-w-1,k,k-w-2,k,k-1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(vert,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return add(p,m,g)}
const signed=(v,k)=>Math.sign(v)*Math.pow(abs(v),k)
function shape(p,m,rows,q=1,pleat=0,n=24){
 const d=[rows[0].map((x,i)=>i===1||i===2?0:x),...rows,rows.at(-1).map((x,i)=>i===1||i===2?0:x)]
 return grid(p,m,n,d.length-1,(u,v,i,j)=>{const [y,x,z,a=0,b=0]=d[j],t=u*P*2,l=1+pleat*cos(14*t);return [a+l*x*signed(sin(t),q),y,b+l*z*signed(cos(t),q)]})}
function plate(p,m,z,pts,thick=.008,bevel=.002){
 let path=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
 return add(p,m,new T.ExtrudeGeometry(path,{depth:thick,bevelEnabled:bevel>0,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel}),0,0,z)}
function arc(p,m,r,y,h,a,b,x=0,z=0){return add(p,m,new T.CylinderGeometry(r,r,h,36,1,true,a,b-a),x,y,z)}
function front(p,m,x,y,z,r,l=.01){return cyl(p,m,x,y,z,r,l,r,'z')}
function lens(p,x,y,z,r,caseM='steel',glass='optic'){
 front(p,'void',x,y,z,r*1.24,r*.46);ring(p,caseM,x,y,z+.2*r,r*1.1,.13*r)
 ball(p,glass,x,y,z+.23*r,r,r,r*.56)
 ball(p,'plasma',x-r*.35,y+r*.42,z+r*.71,r*.104,r*.07,r*.04)}
function around(p,n,fn){for(let i=0;i<n;i++){const k=G(p,'Sector '+i);k.rotation.y=2*P*i/n;fn(k,i)}}
function boxRow(p,m,axis,n,a,b,center,dims){for(let i=0;i<n;i++){const pos=center.slice();pos[axis]=a+(b-a)*i/(n-1);box(p,m,...pos,...dims,0)}}
function sideName(s){return s<0?'Right':'Left'}
async function pram(){
 const o=G()
 shape(o,'ivory',[[0,.119,.146],[.022,.229,.235],[.1,.302,.303],[.222,.359,.35],[.291,.365,.359]],1)
 cyl(o,'leather',0,.292,0,.353,.006)
 for(let [r,h,m] of [[.364,.288,'steel'],[.353,.301,'rust'],[.338,.296,'umber'],[.318,.309,'burlap'],[.18,.021,'ink']])ring(o,m,0,h,0,r,.014,'y')
 const h=G(o,'Canopy pivot',0,.299,0)
 for(const [r,m]of [[.362,'porcelain'],[.351,'leather']])add(h,m,new T.SphereGeometry(r,60,28,P, P,0,H))
 for(let v of [0,.38,.77,1.1]){let a=add(h,v?'steel':'rust',new T.TorusGeometry(.365,v?.004:.011,8,52,P));a.rotation.x=-v}
 for(let s of sides){
   cyl(o,'ceramic',s*.355,.291,0,.073,.031,.073,'x')
   cyl(o,'steel',s*.377,.291,0,.056,.017,.056,'x')
   ring(o,'rust',s*.389,.291,0,.034,.006,'x')
 }
 box(o,'ink',0,.301,.351,.128,.047,.035);for(let j=0;j<5;j++)front(o,j%2?'aqua':'yellow',(j-2)*.021,.307,.371,.006)
 await save(o,'Hover-Pram','悬浮舱 · Hover pram',.78,'x')
}
async function saber(){
 const o=G(),h=G(o,'Hilt')
 cyl(h,'silver',0,.138,0,.019,.259,.019,'y',64)
 around(h,7,(p)=>{box(p,'seal',0,.071,.021,.008,.109,.006,.001);box(p,'ink',0,.071,.025,.011,.104,.004,.001)})
 for(let [y,r,w,m] of [[.012,.021,.012,'gunmetal'],[.129,.021,.005,'steel'],[.144,.023,.012,'chrome'],[.158,.021,.004,'void'],[.217,.022,.008,'ink'],[.228,.021,.006,'chrome'],[.261,.021,.011,'steel'],[.268,.017,.004,'ink']])cyl(h,m,0,y,0,r,w)
 box(h,'gunmetal',0,.146,.023,.021,.056,.016,.002)
 boxRow(h,'pale',1,9,.126,.167,[0,0,.033],[.015,.002,.002])
 front(h,'silver',0,.197,.02,.009,.006);front(h,'red',0,.197,.025,.006,.005)
 ring(h,'steel',0,.005,0,.01,.0016)
 for(let j=0;j<8;j++)arc(h,'ink',.0193,.241,.011,j*P/4,j*P/4+.47)
 const g=G(o,'Blade',0,.27,0)
 paint('aura',0x1293ff,.08,.22,0x1973d6);Object.assign(palette.aura,{transparent:true,opacity:.27,depthWrite:false})
 for(const [r,m] of [[.011,'plasma'],[.013,'aura'],[.016,'aura']]){
  cyl(g,m,0,.467,0,r,.934);ball(g,m,0,.934,0,r,r*.8,r)
 }
 await save(o,'Lightsaber','光剑 · Lightsaber',1.225)
}
async function fighter(){
 const o=G()
 const fuselage=G(o,'Fuselage')
 shape(fuselage,'ivory',[[-6.7,.61,.56],[-6.55,.735,.68],[-3.24,.733,.68],[-1.55,.693,.707],[-.35,.658,.594],[4.67,.331,.36],[5.61,.298,.32],[5.72,.337,.35],[6.42,.308,.3],[6.66,.223,.209],[6.7,.157,.159]],.59).rotation.x=H
 for(let s of sides){
  const r=G(o,'Nose livery')
  for(let i=0;i<11;i++){
   let z=.08+i*.521,x=s*(.653-.067*z)
   box(r,i===2||i===9?'ceramic':'rust',x,.011,z,.033,.183,.502,.004).rotation.y=-s*.067
   if(i%2===0)box(r,'porcelain',x,.046,z+.133,.051,.13,.041,.001)
  }
  for(let j=0;j<8;j++)box(o,'ceramic',s*.54,-.211,1.04+.071*j,.078,.133,.03,.004)
 }
 const canopy=G(o,'Canopy hinge',0,.52,-2.92)
 const sec=[[0,.56,.11],[.67,.45,.527],[1.66,.43,.498],[2.89,.551,.058]]
 for(let i=0;i<3;i++){
  let [z,w,h]=sec[i],[z2,w2,h2]=sec[i+1]
  for(let s of sides){
   grid(canopy,'visor',2,1,(u,v)=>{const w0=w+v*(w2-w),h0=h+(h2-h)*v;return [s*w0*(u===0?0:u===.5?.76:1.18),u===1?-.17:h0,z+(z2-z)*v]})
   rod(canopy,'ivory',.041,[s*w*.76,h,z],[s*w2*.76,h2,z2])
   rod(canopy,'steel',.048,[s*w*.76,h,z],[s*w*1.18,-.16,z])
  }
  rod(canopy,'porcelain',.043,[-w*.76,h,z],[w*.76,h,z])
 }
 const droid=G(o,'Astromech turret',0,.658,-3.69)
 add(droid,'steel',new T.SphereGeometry(.32,32,16,0,2*P,0,H))
 cyl(droid,'blue',0,.042,0,.323,.071)
 lens(droid,0,.169,.26,.071,'blue')
 for(let j=0;j<9;j++)box(o,'gunmetal',0,.707,-4.48-j*.229,1.09,.04,.107)
 for(let s of sides)for(let v of sides){
  const wing=G(o,(s<0?'Port ':'Starboard ')+(v>0?'upper':'lower')+' wing hinge',s*.58,.139*v,-4.32)
  wing.rotation.z=s*v*.055
  let panel=G(wing,'Skin');panel.rotation.x=H
  plate(panel,-v>0?'ivory':'porcelain',-.077,[[0,-1.62],[s*4.996,-.89],[s*5.13,.615],[0,2.028]],.154,.021)
  for(let j=0;j<16;j++){
   const x=1.29+j*.229,z0=-1.594+.14*x,z1=2.01-.275*x
   box(wing,j===10||j===11?'rust':j%2?'ivory':'white',s*x,v*.082,(z0+z1)/2,.217,.012,z1-z0,.001)
  }
  for(let j=0;j<5;j++)box(wing,'rust',s*(3.6+j*.189),.099*v,.441,.107,.016,.437,0)
  const e=G(wing,'Turbine',s*1.045,.356*v,0)
  for(let [z,r,r2,l,m] of [[1.04,.615,.539,1.697,'porcelain'],[1.889,.621,.621,.095,'ceramic'],[1.95,.539,.54,.09,'void'],[.038,.541,.495,.58,'ceramic'],[-1.31,.373,.34,2.474,'steel'],[-2.15,.359,.367,1.093,'ink'],[-2.68,.354,.39,.15,'ceramic'],[-2.771,.315,.32,.061,'ion'],[-2.82,.231,.231,.034,'yellow']])cyl(e,m,0,0,z,r,l,r2,'z')
  ring(e,'ivory',0,0,1.984,.555,.051)
  box(e,'ivory',0,0,2.012,1.11,.077,.079)
  front(e,'ceramic',0,0,2.011,.168,.17)
  for(let j=0;j<19;j++){
   const a=j*2*P/19
   rod(e,'gunmetal',.018,[.175*sin(a),.175*cos(a),1.999],[.494*sin(a+.175),.494*cos(a+.175),1.999])
   rod(e,'ceramic',.023,[.368*cos(a),.368*sin(a),-2.56],[.343*cos(a),.343*sin(a),-1.724])
  }
  for(let i=0;i<6;i++)ring(e,'void',0,0,-.451-.172*i,.369,.041)
  const end=G(wing,'Wingtip',s*5.113,0,0)
  for(let [z,r,l,m] of [[0,.166,2.31,'ivory'],[1.24,.123,.761,'gunmetal'],[3.3,.061,3.71,'steel'],[4.83,.093,.34,'ceramic']])cyl(end,m,0,0,z,r,l,r,'z')
  for(let j=0;j<9;j++)ring(end,'ink',0,0,.34+j*.1,.151,.024)
 }
 for(let [x,z]of [[0,2.9],[-1.54,-4.02],[1.54,-4.02]]){
  const g=G(o,'Landing strut',x,0,z)
  cyl(g,'steel',0,-.93,0,.068,.854);box(g,'ceramic',0,-1.387,0,.342,.093,.716)
 }
 o.updateMatrixWorld(true);const size=new T.Box3().setFromObject(o,true).getSize(V())
 o.scale.set(11.76/size.x,2.4/size.y,13.4/size.z)
 const k=G();k.add(o)
 await save(k,'X-Wing-T65B','X 翼 · T-65B',13.4,'z','center')
}
// Rigid joint animation. One indexed draw per joint, including seams, lights and fasteners.
paint('petrol',0x06737d,.35);paint('reef',0x14bca0,.35);paint('berry',0x982444)
paint('plum',0x8667c9);paint('coral',0xf67d49);paint('mustard',0xf7a61b)
paint('indigo',0x253754);paint('tan',0xa85f3f);paint('skin',0xe5a079);paint('hair',0x34191c)
paint('wine',0x632939);paint('glass',0x164468,.7,.08)
function batch(p){
 const v=[],n=[],uv=[],col=[],idx=[],dedup=new Map()
 for(const a of [...p.children]){
  if(!a.isMesh){batch(a);continue}
  a.updateMatrix()
  const g=a.geometry.clone().applyMatrix4(a.matrix),pt=g.attributes.position,no=g.attributes.normal
  const m=a.material,glow=m.emissive.getHex()?1:0,metal=m.metalness,c=m.color
  for(let i=0;i<(g.index||pt).count;i++){
   const j=g.index?g.index.getX(i):i
   const pos=[pt.getX(j),pt.getY(j),pt.getZ(j)],norm=[no.getX(j),no.getY(j),no.getZ(j)]
   const key=[...pos.map(x=>Math.round(x*1e5)),...norm.map(x=>Math.round(x*500)),m.name].join()
   if(!dedup.has(key)){
    dedup.set(key,v.length/3);v.push(...pos);n.push(...norm);col.push(c.r,c.g,c.b);uv.push(metal,glow)
   }
   idx.push(dedup.get(key))
  }
  p.remove(a)
 }
 if(!idx.length)return
 const g=new T.BufferGeometry()
 for(const [attr,arr,k] of [['position',v,3],['normal',n,3],['color',col,3],['uv',uv,2]])g.setAttribute(attr,new T.Float32BufferAttribute(arr,k))
 g.setIndex(idx)
 const a=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.31,roughness:.41}))
 p.add(a)
}
function animate(root){
 const clips=[]
 for(const [name,len] of [['Idle',3.4],['Walk',.78],['Signal',1.55],['Action',1.1],['Pilot',2.4]]){
  const tracks=[],w=name==='Walk',g=name==='Signal',a=name==='Action',p=name==='Pilot'
  function track(node,fn,move=false){
   const t=[],v=[]
   for(let j=0;j<=16;j++){
    let u=j/16,q=u*2*P;t.push(u*len)
    const vals=fn(q,sin(q),sin(P*u)**.6)
    v.push(...(move?node.position.clone().add(V(...vals)):node.quaternion.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(...vals)))).toArray())
   }
   tracks.push(new (move?T.VectorKeyframeTrack:T.QuaternionKeyframeTrack)(node.name+(move?'.position':'.quaternion'),t,v))
  }
  root.traverse(o=>{
   let id=o.name;if(!id)return
   let s=id.endsWith('L')?1:-1
   if(id==='Body'){
    track(o,(q,t,k)=>[w?.033*t:0,w?.029*Math.cos(q*2)-.025:p?-.34:g?.045*k:.014*t,0],true)
    track(o,(q,t,k)=>[w?.095:p?.08:a?.19*k:0,w?.105*t:g?-.27*k:0,w?.035*t:-.022*t])
   }
   if(id==='Head')track(o,(q,t,k)=>[g?.17*sin(2*q)*k:a?-.16*k:.06*t,w?-.09*t:g?.34*k:.26*t,a?.13*t:.025*t])
   if(id.startsWith('Arm'))track(o,(q,t,k)=>[w?.49*s*t-.09:g&&s<0?-1.4*k:a?-1.31+.14*t:p?-.81:.065*t,-s*(a?.29:0),s*(.12+(g&&s<0?(.96+.18*sin(3*q))*k:.04*t))])
   if(id.startsWith('Elbow'))track(o,(q,t,k)=>[-.28-(w?.21*(1-s*t):g&&s<0?1.29*k:a?.45+.25*t:p?.64:.1*t),0,0])
   if(id.startsWith('Hip'))track(o,(q,t)=>[w?-.5*s*t-.07:p?-1.44:0,0,.052*s])
   if(id.startsWith('Knee'))track(o,(q,t)=>[w?.08+.69*Math.max(0,-s*cos(q)):p?1.45:.065,0,0])
   if(id.startsWith('Track'))track(o,q=>[w?q*2:0,0,0])
   if(id.startsWith('Leg'))track(o,(q,t,k)=>[0,w?.3*s*t:.02*t,w?.32*Math.max(0,s*cos(q)):g?.32*k:0])
  })
  clips.push(new T.AnimationClip(name,len,tracks))
 }
 return clips
}
async function save(root,id,name,size,axis='y',origin='floor'){
 root.name=id;root.updateMatrixWorld(true)
 let b=new T.Box3().setFromObject(root,true)
 root.scale.setScalar(size/b.getSize(V())[axis]);root.updateMatrixWorld(true);b.setFromObject(root,true)
 root.position.y=origin==='floor'?-b.min.y:-(b.min.y+b.max.y)/2
 const clips=root.getObjectByName('Body')?animate(root):[]
 batch(root)
 const holder=G(null,id+'_Model');holder.add(root)
 const data=await new GLTFExporter().parseAsync(holder,{binary:true,trs:true,animations:clips})
 fs.writeFileSync('Models/'+id+'.glb',new Uint8Array(data))
 console.log(id,clips.length,Math.round(data.byteLength/1024)+' KiB')
}
function limbs(body,m,trim,robot=false){
 for(const s of sides){
  const side=s<0?'R':'L'
  const arm=G(body,'Arm'+side,s*.253,.5,0),el=G(arm,'Elbow'+side,0,-.295,0),hand=G(el,'Grip'+side,0,-.29,0)
  ball(arm,m,0,0,0,.104,.116,.106)
  cyl(arm,robot?'gunmetal':m,0,-.147,0,robot?.058:.088,.24,.074)
  cyl(arm,trim,0,-.125,0,.091,.036)
  cyl(arm,'steel',s*.088,-.008,0,.038,.025,.038,'x')
  ball(el,'ink',0,0,0,.079);cyl(el,m,0,-.143,0,.088,.215,.066)
  box(el,'gunmetal',0,-.133,.072,.094,.112,.036)
  box(el,'aqua',0,-.103,.091,.063,.02,.007)
  cyl(el,trim,0,-.225,0,.075,.026)
  box(hand,'boot',0,-.026,0,.116,.142,.119,.039)
  for(let j=0;j<4;j++)box(hand,'gunmetal',0,-.081,.045-j*.03,.115,.069,.026,.012)
  ball(hand,'ink',-.052*s,-.02,.059,.036,.06,.04)
  const hip=G(body,'Hip'+side,s*.119,0,0),knee=G(hip,'Knee'+side,0,-.398,0)
  cyl(hip,robot?'gunmetal':'indigo',0,-.189,0,.108,.398,.087)
  box(hip,m,0,-.19,.052,.171,.269,.105,.037)
  box(hip,trim,s*.088,-.207,0,.037,.16,.135)
  ball(knee,'boot',0,0,0,.093)
  box(knee,trim,0,-.021,.083,.154,.113,.065,.024)
  cyl(knee,'ink',0,-.189,0,.087,.306,.079)
  box(knee,m,0,-.193,.052,.139,.196,.091,.024)
  for(let j=0;j<3;j++)box(knee,'steel',0,-.16-.035*j,.099,.08,.006,.01,0)
  box(knee,'boot',0,-.343,.034,.193,.134,.297,.043)
  box(knee,'gunmetal',0,-.395,.038,.201,.055,.301,.016)
 }
}
function suit(body,m,t,robot=false){
 shape(body,'ink',[[-.061,.175,.119],[.031,.222,.14],[.307,.178,.133],[.542,.213,.134]],.78)
 shape(body,m,[[.101,.199,.143],[.331,.236,.172],[.497,.244,.148],[.573,.163,.114]],.77)
 cyl(body,'gunmetal',0,.573,0,.141,.073)
 ring(body,t,0,.599,0,.139,.013,'y')
 box(body,'gunmetal',0,.329,-.178,.342,.453,.136,.044)
 box(body,m,0,.325,-.254,.288,.384,.062,.03)
 for(const s of sides){
  box(body,'boot',.128*s,.348,.138,.057,.414,.055,.018).rotation.z=-s*.12
  box(body,'steel',.127*s,.376,.17,.069,.053,.019)
  box(body,t,.126*s,.386,.185,.038,.017,.012)
  box(body,t,s*.116,.348,-.293,.027,.304,.016)
  cyl(body,'ceramic',s*.17,.32,-.199,.044,.364)
  ring(body,t,s*.17,.43,-.199,.049,.009,'y')
  box(body,'leather',s*.146,.065,.132,.103,.105,.071)
  box(body,'bronze',s*.146,.078,.171,.081,.01,.009)
  wire(body,'ink',.012,[s*.1,.57,.096],[s*.21,.454,.123],[s*.205,.222,.114],[s*.124,.16,.145])
 }
 for(let j=0;j<5;j++)box(body,'ink',0,.24+.032*j,-.287,.159,.014,.015,0)
 box(body,'aqua',0,.444,-.287,.164,.026,.007)
 box(body,'steel',0,.069,.151,.148,.079,.043)
 box(body,'ink',0,.313,.187,.18,.166,.042)
 box(body,'aqua',0,.348,.215,.126,.042,.014)
 for(let i=0;i<4;i++)box(body,['red','steel','mint','yellow'][i],-.057+i*.038,.281,.213,.024,.034,.013)
 limbs(body,m,t,robot)
 return G(body,'Head',0,.618,0)
}
function helmet(h,m,t,kind){
 ball(h,m,0,.177,0,.203,.222,.201)
 shape(h,'ink',[[.036,.149,.147],[.117,.211,.226],[.235,.213,.219],[.305,.173,.189]],.82)
 ball(h,'glass',0,.184,.079,.211,.13,.166)
 arc(h,t,.218,.294,.033,-1.1,1.1)
 for(const s of sides){
  cyl(h,'ink',s*.202,.148,0,.098,.071,.098,'x')
  cyl(h,t,s*.235,.148,0,.071,.023,.071,'x')
  cyl(h,'steel',s*.248,.148,0,.039,.024,.039,'x')
  box(h,m,s*.118,.045,.144,.078,.076,.046,.012)
  wire(h,'aqua',.006,[s*.035,.231,.231],[s*.118,.226,.204],[s*.168,.213,.166])
 }
 if(kind===1){
  box(h,'ink',0,.077,.205,.142,.107,.104,.025)
  for(let i=-2;i<=2;i++)box(h,'steel',.023*i,.077,.258,.012,.073,.012)
  wire(h,'gunmetal',.021,[.082,.064,.222],[.183,-.045,.178],[.19,-.1,-.129],[.12,-.036,-.164])
  for(const s of sides)box(h,t,s*.05,.389,0,.032,.027,.126)
 }else{
  for(let i=-1;i<=1;i++)lens(h,i*.093,.156,.228-.024*abs(i),i?.031:.053,'gold','red')
  rod(h,'gunmetal',.012,[-.22,.215,0],[-.255,.482,-.074]);ball(h,'red',-.255,.48,-.074,.017)
 }
}
function face(h,m,t,dark){
 let skin=dark?'tan':'skin'
 ball(h,skin,0,.153,0,.151,.189,.153)
 ball(h,skin,0,.091,.042,.131,.121,.111)
 ball(h,'hair',0,.201,-.039,.179,.193,.176)
 if(dark)ball(h,'hair',0,.085,-.154,.098,.149,.112)
 for(let s of sides){
  ball(h,'hair',s*.14,.194,-.01,.034,.079,.083)
  ball(h,'white',s*.059,.158,.144,.032,.021,.012)
  ball(h,'optic',s*.055,.158,.154,.016,.019,.009)
  ball(h,'white',s*.05,.164,.163,.005)
  ball(h,'hair',s*.063,.194,.145,.041,.008,.009).rotation.z=.13*s
  cyl(h,'ink',s*.161,.131,-.01,.065,.043,.065,'x')
  cyl(h,t,s*.184,.131,-.01,.045,.01,.045,'x')
 }
 ball(h,skin,0,.118,.157,.026,.031,.023)
 wire(h,'wine',.005,[-.039,.069,.146],[0,.062,.154],[.039,.069,.146])
 wire(h,'steel',.006,[-.18,.126,0],[-.159,.041,.118],[-.071,.05,.178])
 ball(h,'ink',-.071,.05,.178,.016)
 if(!dark){
  ball(h,m,0,.276,0,.177,.124,.185)
  box(h,t,0,.249,.133,.32,.022,.232,.01)
  box(h,'white',0,.314,.183,.016,.059,.017);box(h,'white',0,.316,.184,.059,.016,.017)
 }else{
  for(let i=-2;i<=2;i++)ball(h,'hair',i*.053,.31,.036,.068,.113-.014*abs(i),.102)
  for(let s of sides)lens(h,s*.08,.267,.156,.062,t,'glass')
 }
}
for(const [id,m,t,height] of [['Kestrel','mustard','porcelain',1.8],['Mira','berry','white',1.69],['Jax','petrol','mustard',1.77],['Slate','indigo','copper',1.91],['Luma','porcelain','petrol',1.83]]){
 const root=G(),body=G(root,'Body',0,.812,0),h=suit(body,m,t,id==='Luma')
 if(id==='Mira'||id==='Jax')face(h,m,t,id==='Jax')
 else if(id==='Luma'){
  cyl(h,'gunmetal',0,.04,0,.078,.095)
  box(h,m,0,.175,0,.363,.267,.308,.078);box(h,'ink',0,.18,.114,.338,.176,.147,.04)
  for(let s of sides){
   box(h,'mint',s*.075,.196,.191,.021,.069,.019)
   cyl(h,t,.18*s,.173,0,.079,.055,.079,'x')
   rod(h,'steel',.009,[s*.128,.282,0],[s*.163,.389,-.047]);ball(h,'aqua',s*.163,.389,-.047,.018)
  }
  for(let i=-2;i<=2;i++)box(h,'aqua',.013*i,.141+.003*i*i,.19,.007,.009,.008,0)
 }else helmet(h,m,t,id==='Kestrel'?1:2)
 await save(root,id,id,height)
}
for(const baby of [true,false]){
 const root=G(),b=G(root,'Body',0,.812,0),m=baby?'plum':'coral',t=baby?'aqua':'gold'
 const h=suit(b,baby?'petrol':'wine',t);h.scale.setScalar(baby?2.05:1.52)
 ball(h,m,0,.234,0,.263,.252,.229)
 for(let s of sides){
  rod(h,m,.095,[s*.128,.368,-.023],[s*.216,.581,-.103],.013)
  ball(h,t,s*.216,.58,-.103,.024)
  ball(h,'ink',s*.109,.245,.19,.072,.094,.041)
  ball(h,baby?'aqua':'yellow',s*.109,.246,.227,.036,.052,.009)
  ball(h,'optic',s*.109,.25,.235,.022,.038,.008)
  ball(h,'plasma',s*.11-.009,.273,.242,.011)
  for(let i=0;i<3;i++)ball(h,t,s*(.147+.021*i),.132+i*.018,.152-.013*i,.008)
 }
 wire(h,'ink',.005,[-.035,.137,.202],[0,.127,.206],[.035,.137,.202])
 if(!baby)for(let i=0;i<6;i++)ball(h,'wine',0,.471-i*.007,-.048*i,.045,.112-.008*i,.063)
 await save(root,baby?'Pip':'Orin','',baby?.53:1.21)
}
{
 const root=G(),b=G(root,'Body',0,.274,0),h=G(b,'Head',0,.145,0)
 box(b,'reef',0,0,0,.48,.246,.481,.078)
 box(b,'ink',0,-.033,.22,.282,.113,.067)
 boxRow(b,'mint',0,7,-.091,.091,[0,-.034,.255],[.016,.056,.009])
 box(h,'mustard',0,.113,0,.522,.266,.357,.085)
 box(h,'ink',0,.117,.13,.461,.231,.154,.062)
 for(let s of sides){
  lens(h,s*.101,.115,.214,.075,'steel','glass')
  ring(h,'aqua',s*.101,.115,.234,.057,.006)
  box(b,'gunmetal',s*.304,-.097,0,.153,.317,.617,.099)
  for(let j=-1;j<=1;j++){
   let wheel=G(b,'Track'+j+(s<0?'R':'L'),s*.343,-.106,j*.192)
   cyl(wheel,'ink',0,0,0,.116,.131,.116,'x')
   cyl(wheel,'steel',s*.068,0,0,.084,.014,.084,'x')
   box(wheel,'mustard',s*.079,0,0,.017,.134,.029,0)
  }
  const arm=G(b,'Arm'+(s<0?'R':'L'),s*.224,.063,.207)
  cyl(arm,'steel',0,-.059,0,.039,.127)
  const elbow=G(arm,'Elbow'+(s<0?'R':'L'),0,-.122,0)
  box(elbow,'mustard',0,-.041,.078,.092,.096,.19)
 }
 await save(root,'Bit','',.73)
}
{
 const root=G(),b=G(root,'Body',0,.331,0),h=G(b,'Head',0,.083,.127)
 ball(b,'copper',0,.031,0,.289,.178,.349)
 ring(b,'gunmetal',0,.03,0,.29,.018,'y').scale.y=1.17
 ball(h,'ink',0,.04,.084,.203,.183,.189)
 lens(h,0,.059,.258,.121,'copper','mint')
 for(let s of sides)for(let j=-1;j<=1;j++){
  const leg=G(b,'Leg'+j+(s<0?'R':'L'),s*.155,.02,j*.141)
  const tip=[s*.258,.062,j*.147],foot=[s*.326,-.31,j*.212]
  rod(leg,'gunmetal',.05,[0,0,0],tip)
  ball(leg,'gold',...tip,.066)
  rod(leg,'copper',.057,tip,foot,.023);ball(leg,'boot',...foot,.042)
 }
 await save(root,'Coil','',.68)
}
await pram();await saber();await fighter()
