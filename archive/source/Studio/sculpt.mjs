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
function ball(p,m,x,y,z,w,h=w,d=w){const a=add(p,m,cache('ball',()=>new T.SphereGeometry(1,28,18)),x,y,z);a.scale.set(w,h,d);return a}
function box(p,m,x,y,z,w,h,d,r=.006){r=Math.min(w*.45,h*.45,d*.45,r);const a=add(p,m,cache([w,h,d,r].join(),()=>r>0?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),x,y,z);return a}
function cyl(p,m,x,y,z,rad,len,bottom=rad,axis='y',n=40){let a=add(p,m,cache(['c',rad,bottom,len,n].join(),()=>new T.CylinderGeometry(rad,bottom,len,n)),x,y,z);if(axis==='z')a.rotation.x=H;if(axis==='x')a.rotation.z=-H;return a}
function ring(p,m,x,y,z,r,b,axis='z'){let a=add(p,m,cache(['r',r,b].join(),()=>new T.TorusGeometry(r,b,8,48)),x,y,z);if(axis==='y')a.rotation.x=H;if(axis==='x')a.rotation.y=H;return a}
function wire(p,m,r,...points){const a=points.map(x=>V(...x));return add(p,m,new T.TubeGeometry(new T.CatmullRomCurve3(a),Math.max(8,a.length*4),r,8,false))}
function rod(p,m,r,a,b,r2=r){let d=V(...b).sub(V(...a)),o=cyl(p,m,...V(...a).lerp(V(...b),.5).toArray(),r2,d.length(),r,'y',16);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function grid(p,m,w,h,fn){let vert=[],idx=[],uv=[]
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){vert.push(...fn(i/w,j/h,i,j));uv.push(i/w,j/h);let k=i+j*(w+1);if(i*j)idx.push(k-w-2,k-w-1,k,k-w-2,k,k-1)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(vert,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return add(p,m,g)}
const signed=(v,k)=>Math.sign(v)*Math.pow(abs(v),k)
function shape(p,m,rows,q=1,pleat=0,n=48){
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
async function save(root,id,name,size,axis='y',origin='floor'){
 root.name=id;root.updateMatrixWorld(true)
 const bounds=()=>new T.Box3().setFromObject(root,true)
 let k=size/bounds().getSize(V())[axis]
 root.scale.setScalar(k);root.updateMatrixWorld(true)
 let b=bounds();const holder=G(null,name)
 root.position.y=origin==='floor'?-b.min.y:-(b.min.y+b.max.y)/2
 holder.add(root);holder.updateMatrixWorld(true)
 let dims=bounds().getSize(V()).toArray().map(v=>+v.toFixed(4)),triangles=0,nodes=0
 holder.traverse(o=>{if(o.isMesh){triangles+=((o.geometry.index||o.geometry.attributes.position).count/3)}else nodes++})
 holder.userData={units:'metres',label:name,anchor:origin,forward:'+Z',up:'+Y'}
 const data=await new GLTFExporter().parseAsync(holder,{binary:true,onlyVisible:true,trs:true})
 fs.writeFileSync('Models/'+id+'.glb',new Uint8Array(data))
 const rec={id,name,dims,triangles:Math.round(triangles),nodes,bytes:data.byteLength}
 specs.push(rec); console.log(id,dims,rec.triangles,Math.round(rec.bytes/1024)+'k')
}
async function orb(){
 const o=G(),body=G(o,'Ball',0,.254,0)
 ball(body,'porcelain',0,0,0,.254)
 for(let j=0;j<6;j++){
  let k=G(body,'Disc '+j);if(j<4)k.rotation.y=j*H;else k.rotation.x=(j===4?H:-H)
  ring(k,'ivory',0,0,.202,.154,.0018)
  for(let u=0;u<4;u++){
   let a=G(k,'Panel');a.rotation.z=u*H
   add(a,'orange',new T.SphereGeometry(.2551,20,9,.04,1.48,.39,.251)).rotation.x=H
   const pt=(r,d=.2557)=>Math.sqrt(d*d-r*r)
   box(a,'orange',0,.106,pt(.106),.067,.045,.003).rotation.x=-.42
   box(a,'steel',0,.112,pt(.112)+.002,.037,.015,.004).rotation.x=-.46
   wire(a,'ceramic',.0012,[.008,.151,.205],[.009,.17,.19],[.01,.181,.178])
   for(let n=0;n<3;n++)front(a,'ink',(n-1)*.008,.111,pt(.111)+.007,.0024,.001)
  }
  for(let [r,z,m] of [[.071,.245,'ivory'],[.059,.249,'steel'],[.049,.252,'porcelain'],[.021,.255,'ceramic']])front(k,m,0,0,z,r,.0045)
  ring(k,'void',0,0,.255,.05,.0014)
  box(k,'ivory',0,0,.259,.022,.028,.003)
  boxRow(k,'void',1,4,-.009,.009,[0,0,.261],[.014,.002,.001])
  for(let i=0;i<8;i++){let a=i*P/4;front(k,'ink',.054*cos(a),.054*sin(a),.254,.002,.002)}
 }
 const h=G(o,'Dome',0,.494,0);h.scale.set(.956,.92,.956)
 shape(h,'porcelain',[[0,.126,.126],[.02,.151,.151],[.05,.149,.149],[.096,.123,.123],[.129,.083,.083],[.146,.028,.028]])
 for(let [y,r,w,m] of [[.013,.145,.005,'steel'],[.022,.151,.006,'ivory'],[.043,.15,.008,'orange'],[.052,.15,.003,'ceramic'],[.124,.092,.005,'orange'],[.14,.056,.004,'steel']])ring(h,m,0,y,0,r,w,'y')
 for(let j=0;j<9;j++)arc(h,'orange',.1516,.032,.011,j*.698,j*.698+.42)
 lens(h,-.025,.091,.125,.041,'ink');lens(h,.057,.067,.127,.018)
 front(h,'red',-.082,.069,.103,.005)
 for(const s of sides){
   const tip=s<0?.171:.188
   cyl(h,'steel',s*.044,(tip+.09)*.5,-.071,.0022,tip-.09)
   cyl(h,'white',s*.044,.124,-.071,.0058,.036)
   cyl(h,'ink',s*.044,tip,-.071,.0025,.007)
 }
 for(let j=0;j<6;j++){
   const a=G(body.children[1+j],'Inset tool recess')
   a.rotation.z=(j%3)*P/4
   front(a,'ivory',0,0,.258,.039,.005)
   for(let k=-1;k<=1;k++)box(a,k===0?'ink':'ceramic',0,k*.014,.261,.039,.008,.002,.001)
   for(let s of sides)front(a,'steel',s*.028,0,.261,.005,.004)
 }
 await save(o,'BB-8','BB-8',.67)
}
async function astromech(){
 const o=G(),b=G(o,'Chassis pivot',0,.63,0),h=G(b,'Rotary dome',0,.229,0)
 cyl(b,'porcelain',0,-.064,0,.219,.567,.219,'y',72)
 for(let y of [-.345,-.321,.2,.219])ring(b,y>.21?'blue':'ceramic',0,y,0,.219,.004,'y')
 cyl(b,'ivory',0,-.37,0,.217,.05,.16)
 for(let i=0;i<16;i++){
  let a=G(b,'Service hatch');a.rotation.y=(i+.5)*P/8
  for(let y of [-.25,-.071,.12]) {
   const h=y===-.25?.116:.181
   box(a,'ceramic',0,y,.216,.075,h,.006,.002)
   box(a,'white',0,y,.219,.07,h-.005,.006,.002)
  }
  if(i%3===0)boxRow(a,'ceramic',1,7,-.272,-.232,[0,0,.223],[.05,.0035,.004])
 }
 for(let i=0;i<2;i++)plate(b,'blue',.224,[[-.128,.177-.046*i],[.12,.177-.046*i],[.089,.148-.046*i],[-.093,.148-.046*i]])
 box(b,'blue',0,-.04,.226,.125,.258,.021,.014)
 for(let y of [-.098,.017]){
  box(b,'steel',0,y,.238,.108,.092,.016,.016)
  box(b,'void',0,y,.249,.086,.072,.012,.012)
  boxRow(b,'ceramic',1,5,y-.026,y+.026,[0,0,.258],[.072,.005,.004])
 }
 for(let s of sides){box(b,'blue',s*.113,.014,.199,.025,.156,.017)
  front(b,'steel',s*.098,-.26,.208,.032,.023);ring(b,'ink',s*.098,-.26,.224,.021,.004)}
 lens(b,0,-.255,.229,.032,'blue','steel')
 add(h,'steel',new T.SphereGeometry(.221,64,32,0,2*P,0,H))
 for(let j=0;j<10;j++){
  add(h,'blue',new T.SphereGeometry(.222,18,10,j*P/5+.031,.54,1.184,.31))
  if(j%2===0||j===3)add(h,'blue',new T.SphereGeometry(.222,20,12,j*P/5+.022,.573,.29,.43))
 }
 ring(h,'blue',0,.009,0,.221,.006,'y')
 cyl(h,'blue',0,.22,0,.054,.009)
 box(h,'blue',-.022,.126,.182,.101,.093,.036).rotation.x=-.52
 lens(h,-.019,.128,.204,.036,'void')
 lens(h,.086,.051,.209,.032,'silver','ink')
 front(h,'red',-.028,.051,.225,.022)
 for(let j=0;j<2;j++)for(let i=0;i<6;i++)front(h,(i+j)%3?'aqua':'blue',-.137+i*.011,.044+j*.015,.2,.004)
 for(let s of [-1,0,1]){
   let l=G(o,s===0?'Retractable foot':sideName(s)+' strut',s*.269,.67,s===0?.115:0)
   if(s!==0){
    cyl(l,'ivory',0,0,0,.116,.114,.116,'x');cyl(l,'steel',s*.065,0,0,.086,.021,.086,'x')
    cyl(l,'blue',s*.078,0,0,.071,.013,.071,'x')
    box(l,'white',0,-.212,0,.108,.408,.148,.025)
    box(l,'blue',s*.055,-.205,0,.016,.276,.082)
    cyl(l,'steel',s*.071,-.204,0,.018,.245)
    for(let z of [-1,1])rod(l,'ivory',.015,[-.052,-.397,z*.045],[-.052,-.122,z*.046])
   }
   box(l,'white',0,-.44,0,.124,.244,.126)
   box(l,'blue',0,-.467,.067,.087,.068,.015)
   shape(l,'porcelain',[[-.667,.094,.157],[-.617,.094,.157],[-.523,.058,.083]],.29)
   box(l,'ink',0,-.666,0,.175,.012,.301)
   for(let a of [-1,1])wire(l,'copper',.008,[a*.035,-.53,.076],[a*.053,-.562,.129],[a*.021,-.609,.148])
 }
 await save(o,'R2-D2','R2-D2',1.085)
}
function cloak(p,m,w,base=.053,top=1.55,full=false){
 grid(p,m,112,32,(u,v)=>{
  const f=1-v,t=(u-.5)*(full?3.68:2.88),r=(w*.94+.23*f)*(1+.044*sin(14*t+.87*v)+.019*sin(24*t+v))
  return [r*sin(t)+.034*f*f, base+(top-base)*v+.017*f*f*cos(8*t),-.08-.18*f-r*.5*cos(t)+.08*v]
 })
}
function helmet(p,type){
 const h=G(p,'Head swivel',0,1.59,0)
 if(type==='C-3PO'){
  shape(h,'gold',[[-.114,.043,.047,0,.02],[-.09,.069,.077,0,.01],[-.036,.092,.092],[.036,.097,.106],[.08,.086,.094],[.109,.057,.067],[.124,.019,.027]],.87)
  for(let s of sides){
   const x=s*.045
   cyl(h,'bronze',s*.096,0,0,.029,.02,.029,'x');cyl(h,'pale',s*.109,0,0,.022,.012,.022,'x')
   ring(h,'bronze',x,.019,.096,.035,.007)
   front(h,'yellow',x,.019,.103,.03,.009)
   ring(h,'pale',x,.019,.109,.029,.0035)
   for(let j=-4;j<5;j++){
     let w=Math.sqrt(.028**2-(j*.006)**2)
     box(h,'bronze',x+j*.006,.019,.11,.0023,w*2,.0016,0)
     box(h,'bronze',x,.019+j*.006,.11,w*2,.0015,.0017,0)
   }
   front(h,'void',x,.019,.112,.009)
   wire(h,'pale',.004,[s*.01,.05,.097],[s*.044,.061,.091],[s*.08,.048,.064])
   wire(h,'bronze',.002,[s*.089,-.005,.046],[s*.067,-.046,.074],[s*.052,-.078,.073])
  }
  plate(h,'pale',.095,[[0,.023],[-.011,-.027],[.011,-.027]],.012)
  box(h,'bronze',0,-.061,.091,.072,.022,.012)
  box(h,'void',0,-.061,.099,.065,.009,.006)
  cyl(h,'gold',0,.13,0,.009,.021);ring(h,'bronze',0,.006,0,.099,.002,'y')
 } else if(type==='Vader'){
  shape(h,'gunmetal',[[-.153,.083,.079],[-.121,.104,.109],[-.019,.117,.119],[.067,.108,.096]],.72)
  shape(h,'shell',[[.006,.151,.165,0,.001],[.039,.146,.16],[.09,.12,.144],[.124,.077,.111],[.144,.027,.055]])
  grid(h,'shell',84,17,(u,v)=>{const a=(u-.5)*4.61,r=.147+.06*(1-v)**2;return [sin(a)*r,-.178+.215*v+.022*cos(a),-cos(a)*r*.91-.007]})
  wire(h,'gunmetal',.011,[0,.015,.164],[0,.082,.139],[0,.145,.022],[0,.116,-.103])
  for(let s of sides){
   ball(h,'optic',s*.065,-.024,.121,.061,.04,.038).rotation.z=.19*s
   wire(h,'shell',.011,[0,-.009,.164],[s*.054,.018,.165],[s*.121,.022,.103],[s*.147,-.019,.04])
   plate(h,'gunmetal',.104,[[s*.028,-.055],[s*.096,-.047],[s*.13,-.018],[s*.083,-.102],[s*.069,-.122]],.022)
   wire(h,'shell',.012,[s*.127,-.036,.087],[s*.09,-.067,.122],[s*.047,-.078,.151])
   ball(h,'chrome',s*.068,-.128,.163,.012)
  }
  plate(h,'shell',.141,[[0,.019],[.018,-.065],[0,-.082],[-.018,-.065]],.023)
  plate(h,'void',.15,[[0,-.051],[-.062,-.129],[.062,-.129]],.012)
  for(let s of sides)rod(h,'gunmetal',.007,[0,-.058,.169],[s*.064,-.129,.167])
  for(let i=-4;i<=4;i++)rod(h,'ceramic',.0024,[i*.011,-.125,.165],[i*.011,-.067-abs(i)*.013,.165])
  box(h,'shell',0,-.132,.158,.136,.014,.021)
  front(h,'silver',0,-.052,.171,.01)
 } else if(type==='Stormtrooper'){
  shape(h,'white',[[-.132,.096,.081,0,.017],[-.093,.116,.103],[-.035,.113,.11],[.024,.128,.126],[.07,.121,.117],[.104,.095,.096],[.126,.05,.059],[.131,.016,.029]],.77)
  arc(h,'seal',.129,.031,.018,-1.45,1.45)
  for(let s of sides){
   ball(h,'white',s*.087,-.073,.057,.053,.056,.081)
   cyl(h,'ivory',s*.128,-.018,0,.043,.022,.043,'x')
   cyl(h,'white',s*.143,-.018,0,.036,.012,.036,'x')
   box(h,'ceramic',s*.15,-.016,0,.009,.032,.045)
   const a=G(h,'Lens',s*.057,0,.124);a.rotation.y=s*.36
   plate(a,'visor',0,[[-.046*s,.013],[.05*s,.016],[.039*s,-.009],[.009*s,-.03],[-.027*s,-.021]],.012,.005)
   plate(h,'ceramic',.108,[[s*.053,-.035],[s*.083,-.036],[s*.094,-.06],[s*.071,-.055]],.004)
   wire(h,'white',.023,[0,-.039,.135],[s*.043,-.056,.131],[s*.082,-.089,.108],[s*.096,-.085,.09])
   wire(h,'ceramic',.007,[0,-.036,.156],[s*.034,-.047,.157],[s*.062,-.069,.142])
   for(let i=0;i<4;i++)box(h,'void',s*(.008+i*.013),-.038-i*.006,.16-.002*i,.005,.011,.005,.001)
   for(let i=0;i<8;i++)box(h,'blue',s*.14,-.083,.019+.009*i,.004,.018,.003,0).rotation.x=-.3
   lens(h,s*.062,-.111,.125,.012,'ceramic','seal')
   ball(h,'white',s*.036,-.093,.109,.034,.039,.027)
  }
  plate(h,'void',.121,[[-.018,-.09],[.018,-.09],[.033,-.134],[-.033,-.134]],.024,.005)
  boxRow(h,'ceramic',0,5,-.014,.014,[0,-.114,.147],[.002,.025,.003])
 } else {
  shape(h,'chrome',[[-.13,.127,.123],[-.067,.129,.132],[.028,.125,.135],[.073,.116,.124],[.112,.09,.102],[.138,.05,.056],[.148,.01,.01]],.82)
  for(let s of sides){
   box(h,'gunmetal',s*.127,-.044,.002,.016,.164,.048)
   box(h,'chrome',s*.137,-.045,0,.009,.133,.026)
   let a=G(h,'Cheek',s*.078,-.058,.101);a.rotation.y=s*.66
   plate(a,'gunmetal',0,[[-s*.053,.064],[.054*s,.055],[.046*s,.01],[-s*.038,-.074]],.01)
   plate(a,'chrome',.022,[[-s*.055,.073],[-s*.017,.045],[-s*.038,-.068],[-s*.056,-.068]],.011)
   wire(h,'steel',.006,[s*.012,.06,.136],[s*.011,.124,.083],[s*.01,.15,0],[s*.01,.135,-.077])
  }
  arc(h,'visor',.143,.02,.041,-1.14,1.14)
  arc(h,'silver',.144,.047,.009,-1.15,1.15)
  plate(h,'optic',.13,[[-.025,.012],[.025,.012],[.017,-.133],[-.017,-.133]],.014)
 }
}
async function figure(type,name,height){
 const o=G(),gold=type==='C-3PO',black=type==='Vader',troop=type==='Stormtrooper',din=type==='Din-Djarin'
 const arm=gold?'gold':black?'shell':troop?'white':'chrome',under=din?'cloth':black?'boot':'seal'
 const w=gold?.186:black?.251:.215
 const spine=G(o,'Pelvis + chest')
 if(black||din)cloak(spine,black?'cape':'cloth',black?.35:.286,.015,1.472,black)
 shape(spine,under,[[.762,.135,.087],[.91,.172,.111],[1.03,.133,.102],[1.2,.16,.113],[1.33,w,.121],[1.427,w,.099],[1.465,.084,.081]],.87)
 shape(spine,black||din?under:arm,[[.76,.077,.094],[.835,.173,.12],[.923,.169,.118]],.68)
 cyl(spine,under,0,1.489,0,.078,.159)
 for(let j=0;j<6;j++)ring(spine,gold?'gold':'seal',0,1.451+j*.012,0,.08,.005,'y')
 if(gold||troop){
  shape(spine,arm,[[1.09,.157,.121],[1.157,.18,.134],[1.2,.168,.13],[1.307,w*1.09,.155],[1.386,w*1.1,.124],[1.446,.123,.103],[1.462,.087,.088]],.79)
  if(gold){
   for(let j=0;j<21;j++){
    const x=(j-10)*.012
    wire(o,['copper','bronze','gold','void','rust','blue','seal'][j%7],.0045,[x,.906,.115],[x*.83+.015*sin(j),.98,.12+.008*cos(j)],[x*.87,1.053,.124],[x,1.118,.116])
   }
   for(let [m,r,z] of [['bronze',.098,.129],['gold',.087,.138],['bronze',.065,.143],['pale',.056,.146]])front(spine,m,0,1.181,z,r)
   ring(spine,'bronze',0,1.181,.154,.048,.002)
   for(let s of sides)wire(spine,'pale',.004,[s*.05,1.292,.151],[s*.097,1.34,.139],[s*.176,1.368,.101])
  }else{
   shape(spine,'white',[[.905,.16,.127],[1.11,.153,.125]],.52)
   for(let j=0;j<4;j++)box(spine,'ivory',0,.962+j*.036,.128,.21,.012,.012)
   box(spine,'white',0,1.024,.131,.115,.116,.015)
   for(let j=0;j<8;j++)front(spine,j%3?'ceramic':'blue',j%2?.026:-.026,.99+.024*(j>>1),.143,.007)
  }
 }
 if(black){
  for(let j=-12;j<=12;j++)rod(o,'seal',.005,[j*.01,.933,.109],[j*.013,1.345,.11])
  shape(o,'shell',[[1.285,.23,.143],[1.37,.311,.164],[1.445,.241,.139],[1.506,.11,.117]])
  for(let s of sides)for(let j=0;j<3;j++){
    const a=s*(.058+j*.066)
    plate(o,'gunmetal',.143,[[a*.5,1.473],[a*.5+s*.03,1.457],[a+s*.032,1.302],[a,1.302]],.011)
  }
  box(o,'seal',0,1.173,.141,.195,.188,.049)
  box(o,'gunmetal',0,1.17,.168,.167,.16,.013)
  for(let s of sides)cyl(o,'steel',s*.074,1.168,.18,.009,.148)
  for(let j=0;j<4;j++){
    box(o,['red','aqua','ceramic','mint'][j],-.031,1.233-j*.023,.181,.037,.016,.012)
    box(o,'steel',.023,1.232-j*.023,.181,.058,.012,.016)
    box(o,j===0?'red':'white',-.044+j*.031,1.117,.183,.018,.038,.019)
  }
  for(let s of sides){
   grid(o,'cape',20,18,(u,v)=>[s*(.098+.154*u+.106*(1-v)),.075+v*1.299,.074+.05*cos(u*3)+.017*sin(14*u)+.059*(1-v)])
   box(o,'void',s*.141,.925,.146,.091,.097,.047)
   for(let j=0;j<2;j++)front(o,'mint',s*.14+(j-.5)*.032,.949,.176,.008)
   boxRow(o,'steel',0,6,s*.14-.03,s*.14+.03,[0,.909,.173],[.006,.032,.005])
  }
 }
 if(din){
  for(let s of sides){
   plate(o,'chrome',.106,[[s*.008,1.393],[s*.165,1.395],[s*.206,1.284],[s*.113,1.207],[s*.038,1.221],[s*.009,1.267]],.044,.009)
   plate(o,'steel',.101,[[s*.02,1.206],[s*.131,1.196],[s*.115,1.133],[s*.018,1.139]],.031)
   cyl(o,'gunmetal',s*.13,1.23,-.222,.068,.422)
   cyl(o,'chrome',s*.13,1.458,-.222,.028,.084,.071)
   cyl(o,'steel',s*.13,1.016,-.222,.064,.066,.052)
  }
  for(let j=0;j<3;j++)box(o,'gunmetal',0,1.1-.041*j,.138,.242-j*.018,.034,.042)
  box(o,'chrome',0,1.27,-.203,.204,.4,.122,.036)
  box(o,'ink',.089,1.358,.161,.045,.009,.012)
  for(let j=0;j<4;j++)ring(o,'cloth',0,1.435+.018*j,0,.137-j*.009,.027,'y')
  const belt=G(o,'Sling',0,1.159,.179);belt.rotation.z=-.626
  box(belt,'leather',0,0,0,.071,.668,.024)
  for(let j=0;j<8;j++)cyl(belt,'steel',0,.001+j*.03,.023,.009,.076,.009,'x')
 }
 if(!gold){
  shape(o,din?'leather':troop?'white':'seal',[[.882,.185,.131],[.954,.185,.131]],.57)
  if(!black)for(let i=-5;i<=5;i++){
   const a=i*.27,b=G(o,'Belt slot',.192*sin(a),.913,.147*cos(a));b.rotation.y=a
   box(b,din?'leather':'white',0,0,0,.042,din?.115:.077,.047)
   if(din)front(b,'bronze',0,.017,.026,.006)
  }
  box(o,troop?'white':'steel',0,.917,.172,.096,.075,.022)
  if(!troop)box(o,'void',0,.917,.184,.043,.042,.01)
 }
 for(let s of sides){
  const leg=G(o,sideName(s)+' hip',s*.104,.824,0)
  leg.rotation.z=s*(din?.12:.066)
  const shin=G(leg,sideName(s)+' knee',0,-.383,0);shin.rotation.x=.052
  const foot=G(shin,'Foot',0,-.365,.02);foot.rotation.y=s*.16
  const lower=gold&&s===-1?'silver':arm
  cyl(leg,under,0,-.18,0,.081,.397,.059)
  ball(leg,under,0,-.387,0,.071)
  cyl(shin,under,0,-.176,0,.057,.373,.043)
  if(troop||black) {
    for(let j=0;j<7;j++) ring(leg,under,0,-.355-j*.011,0,.065,.004,'y')
    for(let j=0;j<3;j++)ring(shin,under,0,-.062+j*.01,0,.059,.004,'y')
  }
  if(!black)shape(leg,din&&s===1?'leather':arm,[[-.335,.067,.078],[-.273,.074,.083],[-.124,.092,.092],[-.049,.091,.097]],.83)
  if(din||black)for(let j=0;j<10;j++)ring(leg,under,0,-.109-j*.022,0,.074-.0012*j,.007,'y')
  if(!din||s===1)shape(shin,lower,[[-.372,.053,.062],[-.314,.056,.061],[-.146,.081,.086,0,-.009],[-.05,.072,.074]],.78)
  else for(let j=0;j<7;j++)cyl(shin,'leather',0,-.111-.034*j,0,.078-.003*j,.03,.069-.003*j)
  box(shin,lower,0,-.023,.066,.112,.09,.055,.024)
  if(gold){
   for(let a of sides)cyl(shin,lower,a*.075,-.011,0,.049,.02,.049,'x')
   wire(shin,'bronze',.004,[0,-.075,.075],[0,-.17,.077],[0,-.32,.062])
   cyl(leg,'bronze',0,-.338,0,.071,.013)
  }
  box(foot,under,0,-.046,.038,.139,.035,.249,.017)
  box(foot,gold?lower:troop?'white':'boot',0,.001,.024,.136,.089,.218,.036)
  ball(foot,gold?lower:troop?'white':'boot',0,-.004,.106,.067,.045,.057)
  const armG=G(o,sideName(s)+' shoulder',s*(w+.035),1.363,0)
  armG.rotation.z=s*(gold?.245:.142);armG.rotation.x=-.025
  const elbow=G(armG,sideName(s)+' elbow',0,-.295,0)
  elbow.rotation.x=gold?-.62:s===-1?-.195:-.105
  const wrist=G(elbow,sideName(s)+' wrist',0,-.255,0)
  cyl(armG,under,0,-.156,0,.066,.298,.052)
  ball(elbow,under,0,0,0,.062)
  cyl(elbow,under,0,-.129,0,.055,.245,.036)
  if(!black&&!din)cyl(armG,arm,0,-.167,0,.078,.179,.067)
  shape(elbow,arm,[[-.251,.041,.044],[-.215,.051,.058],[-.091,.071,.075],[-.053,.067,.068]],.83)
  if(black||din)for(let j=0;j<7;j++)ring(armG,under,0,-.13-j*.018,0,.065,.004,'y')
  ball(armG,arm,0,-.007,0,.097,.092,.106)
  if(gold){
    for(let j=0;j<3;j++)cyl(armG,'bronze',s*(.09+j*.005),-.018,0,.055-.011*j,.005,.055-.011*j,'x')
    for(let j=0;j<2;j++)ring(elbow,'bronze',0,-.101-j*.121,0,.068-.017*j,.0026,'y')
  }
  if(troop) {
    let k=G(armG,'Shoulder ridge')
    k.rotation.z=s*.12
    box(k,'white',s*.094,-.016,.005,.014,.139,.039)
    for(let i=0;i<5;i++)box(elbow,'ivory',s*.065,-.105-.021*i,.004,.006,.012,.022,.001)
  }
  cyl(armG,arm,0,-.057,0,.097,.084,.088)
  if(gold){
    cyl(elbow,'gold',0,0,0,.054,.129,.054,'x')
    cyl(elbow,'bronze',s*.069,0,0,.036,.023,.036,'x')
    for(let v of [-1,1])rod(armG,'pale',.007,[s*.066,-.191,v*.046],[s*.06,-.397,v*.056])
    for(let j=0;j<3;j++)ring(armG,'bronze',0,-.19-j*.024,0,.073,.003,'y')
  }
  if(din){
    box(elbow,'gunmetal',s*.062,-.116,.012,.037,.158,.072)
    for(let j=0;j<4;j++)box(elbow,j?'steel':'red',s*.084,-.081-j*.021,.02,.005,.009,.03)
    if(s<0)for(let a of sides)wire(armG,'gunmetal',.004,[-.092,-.061,a*.044],[-.098,-.018,a*.026],[-.092,.013,0])
  }
  ball(wrist,gold?'gold':'boot',0,-.049,0,.042,.069,.054)
  box(wrist,arm,s*.031,-.048,0,.021,.069,.077,.009)
  for(let j=0;j<4;j++){
   const z=(j-1.5)*.022
   const f=G(wrist,'Digit '+j,0,-.084,z);f.rotation.z=-s*(.25+.08*j)
   cyl(f,gold?'gold':'seal',0,-.018,0,.011,.043)
   ball(f,gold?'pale':'boot',0,-.041,0,.011)
   rod(f,gold?'gold':'boot',.009,[0,-.041,0],[-s*.021,-.062,0])
  }
  rod(wrist,gold?'gold':'seal',.016,[-s*.009,-.028,.036],[-s*.026,-.083,.057])
 }
 helmet(o,type)
 await save(o,type,name,height)
}
async function child(baby){
 const o=G(), skin=baby?'sage':'olive',m=baby?'burlap':'linen',head=G(o,'Head',0,.465,0)
 const face=G(head,'Face');face.scale.setScalar(baby?1:.8)
 if(!baby)head.position.y=.554
 shape(face,skin,[[-.112,.043,.062,0,.03],[-.091,.101,.09,0,.026],[-.047,.149,.123,0,.012],[.019,.162,.139],[.062,.144,.13],[.1,.106,.097],[.128,.053,.041],[.132,.011,.009]])
 for(let s of sides){
  const ear=G(head,sideName(s)+' ear',s*(baby?.124:.096),.016,-.016)
  ear.rotation.z=s*(baby?.19:.39);ear.scale.setScalar(baby?1:.64)
  for(const inset of [0,1]){
   const a=G(ear,inset?'Inner ear':'Ear rim')
   a.position.set(s*inset*.01,0,inset*.013)
   grid(a,inset?'ear':skin,26,18,(u,v)=>{
    const h=(.075-.05*u)*pow(1-u,.52)*(.72+.35*sin(5*u))*(inset?.69:1)
    const ang=(v-.5)*(inset?2.39:6.283)
    return [s*u*(inset?.219:.255),h*sin(ang)+.016*sin(u*4),h*(.4*cos(ang)+.32*sin(ang)**2)-.035*u]})
  }
  wire(ear,skin,.009,[0,.041,.026],[s*.066,.064,.021],[s*.152,.043,-.004],[s*.235,-.001,-.033])
  const x=s*.066,y=-.006
  ball(face,skin,x,y-.026,.101,.067,.043,.032)
  ball(face,baby?'olive':'crease',x,y,.12,.056,.045,.023)
  const eye=G(face,'Eye',x,y,baby?.131:.125)
  eye.rotation.y=s*.27
  if(baby){
    ball(eye,'iris',0,0,0,.046,.043,.026)
    ball(eye,'optic',0,0,.009,.041,.041,.024)
    ball(eye,'white',-.013,.018,.029,.0075)
    ball(eye,'plasma',-.021,.008,.029,.0024)
  } else {
    ball(eye,'ivory',0,0,0,.041,.021,.019)
    ball(eye,'iris',-.003*s,0,.014,.015,.015,.009)
    ball(eye,'optic',-.004*s,.001,.021,.008,.008,.006)
    ball(eye,'white',-.01,.008,.026,.004)
    wire(face,'olive',.019,[s*.013,.011,.137],[s*.054,.026,.145],[s*.107,.019,.105],[s*.135,.027,.071])
    wire(face,'olive',.009,[s*.027,-.006,.135],[s*.055,-.019,.139],[s*.084,-.022,.137],[s*.108,-.011,.119])
    for(let j=0;j<4;j++)wire(face,'olive',.0032,[s*.082,.04-j*.008,.135],[s*.113,.018-j*.008,.118],[s*.14,.017-j*.008,.068])
    for(let j=0;j<23;j++){
      let a=j/23
      wire(face,'wool',.0009,[s*(.09+.051*a),.108-.063*a,.04],[s*(.153+.022*a),.101-.059*a,.009],[s*(.16+.021*cos(4*j)),.085-.119*a,-.051])
    }
  }
  for(let j=0;j<(baby?1:4);j++)wire(face,baby?'sage':'olive',.004,[s*.029,-.023-j*.006,.138],[s*.061,-.045-j*.006,.135],[s*.095,-.04-j*.006,.128],[s*.122,-.024-j*.006,.107])
  ball(face,'crease',s*.012,-.039,.162,.006,.004,.003)
 }
 ball(face,skin,0,-.024,.139,baby?.022:.029,baby?.019:.04,baby?.023:.03)
 wire(face,'crease',.004,[-.038,-.07,.122],[-.017,-.063,.133],[0,-.065,.136],[.016,-.063,.133],[.038,-.069,.122])
 wire(face,skin,.006,[-.032,-.075,.122],[0,-.074,.134],[.032,-.075,.122])
 for(let j=0;j<(baby?2:5);j++){
  const z=.135-.008*j
  wire(face,skin,baby?.002:.004,[-.084,.038+.01*j,z-.027],[-.048,.053+j*.01,z-.008],[.002,.046+j*.01,z],[.034,.048+j*.01,z-.005],[.079,.044+j*.01,z-.029])
 }
 const height=baby?.37:.479
 if(!baby){
  cyl(o,'olive',0,.47,0,.056,.128)
  shape(o,'umber',[[.338,.1,.074],[.393,.107,.086],[.477,.099,.085],[.489,.071,.067]],.87,.035)
  for(let s of sides)wire(o,'linen',.019,[s*.121,.327,.071],[s*.114,.452,.059],[s*.06,.47,.067],[s*.005,.404,.094])
 }

 shape(o,baby?'burlap':'umber',[[.018,.143,.121],[.05,.139,.119],[.169,.108,.087],[height-.092,.117,.087],[height,.064,.061]],1,.047,72)
 if(!baby){
  for(let s of sides)grid(o,m,36,18,(u,v)=>[s*((.042+.113*u)*(1.2-v*.39)+.016*cos(v*3)),.036+.435*v+.011*sin(u*11),.088*(1-u*u)+.01*cos(u*18)+.006*v])
  shape(o,'leather',[[.224,.114,.094],[.253,.115,.094]])
  wire(o,'wood',.013,[-.172,.004,.157],[-.193,.167,.153],[-.173,.262,.139],[-.178,.296,.142],[-.194,.294,.127])
  for(let s of sides)for(let j=-1;j<=1;j++)ball(o,skin,s*.088+j*.025,.019,.09,.017,.019,.061)
 }
 for(let s of sides){
  let a=G(o,sideName(s)+' sleeve',s*.105,height-.062,0)
  a.rotation.x=-.79;a.rotation.z=s*.44
  shape(a,m,[[-.178,.068,.067],[-.163,.07,.07],[-.04,.052,.054],[0,.039,.038]],1,.04)
  cyl(a,baby?'wool':'linen',0,-.171,0,.072,.021)
  ball(a,skin,0,-.184,0,.037)
  for(let j=-1;j<=1;j++)rod(a,skin,.011,[j*.016,-.184,.009],[j*.034,-.225+.01*abs(j),.005],.006)
 }
 if(baby)for(let j=0;j<4;j++)ball(o,'wood',-.023,.077+j*.055,.102,.007)
 if(baby)shape(o,'wool',[[.281,.134,.118],[.318,.156,.128],[.37,.154,.125],[.39,.132,.108]],.83,.018,64)
 else wire(o,m,.031,[-.129,.35,.06],[-.075,.465,.051],[0,.399,.084],[.108,.451,.043])
 await save(o,baby?'Grogu':'Yoda',baby?'古古 · Grogu':'尤达 · Yoda',baby?.34:.66)
}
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
await orb();await astromech()
await figure('C-3PO','C-3PO',1.71)
await figure('Vader','达斯·维达 · Darth Vader',2.03)
await figure('Stormtrooper','风暴军 · Stormtrooper',1.85)
await figure('Din-Djarin','曼达洛人 · Din Djarin',1.8)
await child(false);await child(true);await pram();await saber();await fighter()
fs.writeFileSync('catalog.json',JSON.stringify(specs,null,2))
