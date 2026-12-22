import {buildSection} from './section.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id),V=T.Vector3,pi=Math.PI,tau=pi*2,{sin,cos,abs,min,max}=Math,clamp=T.MathUtils.clamp
let seed=444
function rand(){seed=16807*seed%2147483647;return seed/2147483647}
function createRenderer(){
 try{return new T.WebGLRenderer({antialias:true,alpha:false})}
 catch(e){$('loading').textContent='请在支持 WebGL 2 的浏览器中开启硬件加速';throw e}
}
const r=createRenderer(),canvas=r.domElement
document.body.prepend(canvas)
r.autoClear=false
const scene=new T.Scene(),sky=new T.Scene(),cabin=new T.Scene(),hold=new T.Scene(),cam=new T.PerspectiveCamera(41,1,.08,1600),eye=cam.clone(),inside=cam.clone()
const loader=new T.TextureLoader(),tex={}
await Promise.all(['sky','metal','world','armor','patina','grating','alloy','lining'].map(async k=>{
 let t=tex[k]=await loader.loadAsync(globalThis.files?.[k]||k+'.jpg');t.colorSpace=k==='patina'?T.NoColorSpace:T.SRGBColorSpace;t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());t.wrapS=t.wrapT=T.RepeatWrapping
}))
function mesh(p,g,m,x=0,y=0,z=0){
 let o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);return o
}
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
const basic=color=>new T.MeshBasicMaterial({color}),ball=new T.SphereGeometry(1,32,20),boxG=new T.BoxGeometry(),cylG=new T.CylinderGeometry(1,1,1,28),unit=new V(0,1,0)
function illuminate(p,strength=1){
 p.add(new T.HemisphereLight(0xc4dbff,0x756c86,1.14*strength))
 for(let [x,y,z,c,l] of [[-7,8,-3,0xffe2bf,3.25],[5,1,2,0x88cfff,1.36],[1,-4,-6,0xb6cbff,.48]]){
 let sun=new T.DirectionalLight(c,l*strength);sun.position.set(x,y,z);p.add(sun)
 }}
illuminate(scene);illuminate(cabin,.55);illuminate(hold,.29)
const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128
let ctx=glowCanvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
for(let [s,c] of [[0,'#ffffffff'],[.12,'#ffffffb5'],[.4,'#ffffff39'],[1,'#ffffff00']])grad.addColorStop(s,c)
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const glowTex=new T.CanvasTexture(glowCanvas)
const glowMaterials=new Map()
function flare(p,x,y,z,c,size,alpha=1){
 const key=c+':'+alpha
 if(!glowMaterials.has(key))glowMaterials.set(key,new T.SpriteMaterial({map:glowTex,color:c,depthWrite:false,transparent:true,opacity:alpha,blending:T.AdditiveBlending}))
 let o=new T.Sprite(glowMaterials.get(key))
 p.add(o);o.position.set(x,y,z);o.scale.setScalar(size);return o
}
mesh(sky,new T.SphereGeometry(1050,64,32),new T.MeshBasicMaterial({side:T.BackSide,map:tex.sky}))
for(let j=0;j<3;j++){
 let vertices=[]
 for(let i=0;i<[15500,3000,550][j];i++){
 let a=rand()*tau,b=Math.acos(rand()*2-1)
 vertices.push(740*sin(a)*sin(b),740*cos(b),740*cos(a)*sin(b))
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 sky.add(new T.Points(geo,new T.PointsMaterial({size:[1,1.45,2.5][j],sizeAttenuation:false,transparent:true,opacity:[.48,.82,1][j],color:[0xb5cffe,0xffedd6,0xffffff][j]})))
}
const planet=group(sky)
const world=mesh(planet,new T.SphereGeometry(108,96,64),new T.ShaderMaterial({
 uniforms:{map:{value:tex.world}},
 vertexShader:'varying vec3 N;varying vec2 U;void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 N;varying vec2 U;uniform sampler2D map;
 void main(){vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.86,.48,-.24)));
 vec3 c=texture2D(map,U).rgb*(.042+max(0.,l)*1.55)+vec3(.002,.006,.019);
 c+=pow(1.-max(0.,dot(n,normalize(vec3(-.34,-.15,1.)))),3.)*vec3(.18,.59,1.)*smoothstep(-.33,.7,l);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
flare(planet,0,0,0,0x4276fe,346,.49)
const cushion=new RoundedBoxGeometry(1,1,1,1,.118)
const ship=group(scene),bone=0xe5e1d3,red=0xa34935,steel=0x8f9393,dark=0x3a4044,black=0x161b21,gray=0xb4b4ac,brass=0xc59952
let parts=[],root=new T.Matrix4()
function local(x,y,z,ry,fn,rx=0,rz=0){
 let saved=root;root=saved.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z));fn();root=saved
}
function add(g,c,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0,light=false){
 const mat=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new V(w,h,d)).setPosition(x,y,z)
 parts.push({g,c,mat:mat.premultiply(root),light})
}
const box=(...a)=>add(boxG,...a),disc=(c,x,y,z,r,h,...a)=>add(cylG,c,x,y,z,r,h,r,...a)
function line(c,a,b,w){
 let p=new V(...a),q=new V(...b),mid=p.clone().lerp(q,.5),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(unit,q.clone().sub(p).normalize()),'YXZ')
 disc(c,...mid.toArray(),w,p.distanceTo(q),e.x,e.y,e.z)
}
function bake(p){
 for(let light of [false,true]){
 let all=parts.filter(a=>a.light===light),batches=new Map()
 let mat=light?new T.MeshBasicMaterial():p===hold?new T.MeshStandardMaterial({map:tex.metal,roughness:.67,metalness:.142,side:T.DoubleSide}):new T.MeshStandardMaterial({map:tex.metal,metalness:.25,roughness:.56,side:T.DoubleSide})
 let unique=[],skin=[]
 for(let a of all){
 if(a.g===boxG||a.g===cylG||a.g===ball||a.g===cushion){if(!batches.has(a.g))batches.set(a.g,[]);batches.get(a.g).push(a)}
 else{
 let g=a.g.index?a.g.toNonIndexed():a.g.clone();g.applyMatrix4(a.mat)
 let n=g.attributes.position.count,col=new T.Color(a.c),arr=new Float32Array(n*3)
 for(let i=0;i<n;i++)col.toArray(arr,i*3)
 g.setAttribute('color',new T.BufferAttribute(arr,3));(a.g.armor&&(p===ship||p.userData.useArmor)?skin:unique).push(g)
 }}
 if(skin.length){
 let m=mat.clone();m.map=tex.armor;m.bumpMap=tex.armor;m.bumpScale=.024;m.roughness=.69;m.vertexColors=true
 mesh(p,mergeGeometries(skin),m)
 }
 if(unique.length){let m=mat.clone();m.vertexColors=true;mesh(p,mergeGeometries(unique),m)}
 for(let [g,list] of batches){
 let m=new T.InstancedMesh(g,mat,list.length)
 list.forEach((a,i)=>{m.setMatrixAt(i,a.mat);m.setColorAt(i,new T.Color(a.c))});p.add(m)
 }}
 parts=[]
}
let panelCount=0
function plate(points,depth,c){
 let geom=new T.BufferGeometry(),P=[],U=[]
 function tri(a,b,c){for(let p of [a,b,c]){P.push(...p);U.push((p[0]+p[1])*.19,p[2]*.19)}}
 let bottom=points.map(([x,y,z])=>[x,y-depth,z])
 for(let i=1;i<points.length-1;i++)tri(points[0],points[i],points[i+1])
 for(let i=1;i<points.length-1;i++)tri(bottom[0],bottom[i+1],bottom[i])
 points.forEach((p,i)=>{let j=(i+1)%points.length;tri(p,bottom[i],bottom[j]);tri(p,bottom[j],points[j])})
 if(points.length===4&&depth>.09){
 const k=(panelCount++*37)%64
 const q=[0,1,2,0,2,3],uv=[]
 for(let j of q)uv.push((k%8+([1,2].includes(j)?.998:.002))/8,(Math.floor(k/8)+(j>1?.998:.002))/8)
 for(let j=0;j<12;j++)U[j]=uv[j]
 for(let j=12;j<U.length;j++)U[j]*=.17
 geom.armor=true
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(P,3));geom.setAttribute('uv',new T.Float32BufferAttribute(U,2));geom.computeVertexNormals();add(geom,c,0,0,0)
}
function color(){let a=rand();return a<.033?0x9a4d3d:a<.048?0xc8a56f:a<.1?0x96918a:a<.3?0xbcbab2:[bone,0xd5d4cc,0xf1ebdc,0xc9c7c0][Math.floor(rand()*4)]}
function ring(x,y,z,r,t,c,rx=pi/2,ry=0){add(new T.TorusGeometry(r,t,6,36),c,x,y,z,1,1,1,rx,ry)}
function bits(x,y,z,w,d,n){
 for(let i=0;i<n;i++)box([steel,dark,gray,black,bone][i%5],x+w*(rand()-.5),y+.068,z+d*(rand()-.5),.065+rand()*.21,.07+rand()*.22,.11+rand()*.47)
}
// Share selected assemblies before they are batched into the closed hull.
const cutParts=[],banquette=[]
let mark=0
const keep=(list=cutParts)=>{list.push(...parts.slice(mark))}

disc(dark,0,0,0,12.24,1.38)
for(let side of [0,pi])local(0,0,0,0,()=>{
if(side)mark=parts.length
 add(new T.CylinderGeometry(2.15,12.56,1.43,96),0x505453,0,1.36,0)
 let H=d=>2.5-.143*d
 for(let i=0;i<52;i++){
 let a=i*tau/52,b=(i+1)*tau/52
 let prev=2.22
 for(let j=0;j<5;j++){
 let end=j===4?12.76:4.3+j*2.02+rand()*.94,h=rand()*.088
 const pt=(t,d)=>[sin(t)*d,H(d)+h,cos(t)*d]
 plate([pt(a+.0015,prev),pt(a+.0015,end),pt(b-.0015,end),pt(b-.0015,prev)],.16,color())
 prev=end+.034
 }
 local(0,0,0,(a+b)/2,()=>{
 for(let k=0;k<10;k++){
 let z=3.1+rand()*9.36,x=(rand()-.5)*z*.086
 box(k%3?gray:dark,x,H(z)+.1,z,.08+rand()*.18,.046,.075+rand()*.34,.142)
 }
 if(i%4===0){box(black,0,1.32,8.6,.83,.12,2.26,.14);bits(0,1.47,8.42,.71,1.72,16)}
 })
 }
 disc(steel,0,2.15,0,2.52,.41);disc(bone,0,2.41,0,2.23,.23)
 ring(0,2.55,0,1.84,.11,dark);disc(gray,0,2.59,0,1.66,.22)
 disc(black,0,2.72,0,.9,.12);ring(0,2.78,0,.94,.074,bone)
 for(let i=0;i<8;i++)box(steel,0,2.8,0,1.81,.07,.056,0,i*pi/8)
 for(let s of [-1,1]){
 box(steel,s*.44,2.99,-.55,.48,.5,1.5)
 for(let y of [2.89,3.15]){line(dark,[s*.44,y,-1],[s*.44,y,-4.16],.083);line(gray,[s*.44,y,-1],[s*.44,y,-2.52],.139)}
 }
if(side)keep()
},0,side)
mark=parts.length
for(let i=0;i<144;i++)local(0,0,0,i*tau/144,()=>{
 box(dark,0,0,12.26,.53,1.24,.33)
 for(let j=0;j<5;j++)box(j%3?steel:gray,rand()*.38-.19,rand()*.92-.46,12.47,.19+rand()*.27,.08+rand()*.21,.22+rand()*.32)
 if(i<19||i>125){
 box(black,0,0,12.78,.59,1.28,.22)
 box(0x49bfff,0,0,12.92,.557,.94,.1,0,0,0,true)
 box(0xdfffff,0,0,12.99,.53,.59,.08,0,0,0,true)
 if(i%2===0)flare(ship,sin(i*tau/144)*13.14,0,cos(i*tau/144)*13.14,0x28abff,4.9,.73)
 }
})
keep()
for(let s of [-1,1]){
 local(s*10.56,0,0,s*pi/2,()=>{
 box(steel,0,0,-2.9,4.15,2.44,10)
 for(let j=0;j<10;j++)box(color(),0,1.75-.057*j,-6.8+j*.96,3.95,.26,.924,.05)
mark=parts.length
 disc(gray,0,0,2.2,1.53,1.33,pi/2);disc(dark,0,0,2.95,1.22,.22,pi/2)
 ring(0,0,3.1,1.26,.15,bone,0)
 disc(steel,0,0,3.11,.94,.13,pi/2)
 for(let j=0;j<8;j++)box(dark,0,0,3.2,1.79,.1,.09,0,0,j*pi/8)
 })
keep()
 const fork=(z,t,y)=>[s*(1.46+(1.49+(22-z)*.473)*t),y,-z]
const start=parts.length
 plate([fork(6,0,.59),fork(6,1,.59),fork(22,1,.59),fork(22,0,.59)],1.28,dark)
 for(let j=0;j<9;j++)for(let k=0;k<3;k++){
 let z=6+j*1.78,q=min(22,z+1.735),a=k/3+.007,b=(k+1)/3-.007,h=1.62-(z-6)*.056
 plate([fork(z,a,h),fork(z,b,h),fork(q,b,h-.1),fork(q,a,h-.1)],h-.49,color())
 plate([fork(z,a,-.65),fork(z,b,-.65),fork(q,b,-.65),fork(q,a,-.65)],.42,color())
 }
 for(let j=0;j<35;j++){
 box(j%3?steel:gray,s*1.46,rand()*.66-.33,-8-j*.393,.31,.21,.33)
 box(dark,s*(3+(22-8-j*.393)*.473),0,-8-j*.393,.19,.74,.31,0,s*.43)
 }
 for(let z of [11.94,16.92]){
 let x=s*(z>14?3.14:4.21),y=1.7-(z-6)*.056
 disc(black,x,y,-z,1.03,.088);for(let j=0;j<23*5;j++)rand()
 }
 box(black,s*2.17,.07,-22,.86,.49,.14)
 box(0xffeaca,s*2.17,.07,-22.09,.54,.21,.13,0,0,0,true);flare(ship,s*2.17,.07,-22.25,0xffdda8,1.72)
for(const component of parts.slice(start)){
 const {g,mat}=component
 if(g.armor){
 const z=g.attributes.position
 const nose=Math.min(...Array.from({length:z.count},(_,i)=>z.getZ(i)))
 if(nose> -10)continue
 if(nose< -21.99&&z.getZ(0)> -7)continue
 if(s>0&&z.getY(0)>.6&&z.getX(1)>6.35&&nose> -15.2)continue
 }else if(mat.elements[14]> -9.6)continue
 cutParts.push(component)
}
}
box(dark,0,0,-9.34,2.82,2.65,7.67)
for(let j=0;j<9;j++)box(color(),0,1.91-j*.051,-5.71-j*.83,2.68,.32,.79,-.06)
for(let x of [-1,1])line(steel,[x,1.82,-5],[x,1.48,-13],.09)
for(let j=0;j<6;j++){
 let x=(j%3-1)*3.33,z=(j<3?5.91:9.12)-abs(x)*.14,y=2.71-.143*Math.hypot(z,x)
 local(x,y,z,0,()=>{
 disc(dark,0,0,0,1.62,.14);disc(black,0,.1,0,1.31,.18)
 ring(0,.19,0,1.36,.12,steel);ring(0,.19,0,1.19,.046,gray)
 for(let i=-7;i<=7;i++)box(0x555b61,i*.145,.214,0,.048,.042,2*Math.sqrt(1.33-(i*.145)**2))
 for(let i=-2;i<=2;i++)box(dark,0,.234,i*.41,2*Math.sqrt(1.35-(i*.41)**2),.06,.081)
 },.14)
}
// Offset cockpit and connecting tube
line(gray,[5.6,0,-4.23],[11.06,0,-8.67],1.68)
local(11.05,0,-9.48,0,()=>{
 disc(bone,0,0,0,1.84,5.2,pi/2)
 for(let i=0;i<8;i++)ring(0,0,2.53-i*.719,1.833,i%3?.04:.105,i%3?steel:gray,0)

 for(let i=0;i<10;i++){
 let a=i*tau/10
 line(steel,[1.8*sin(a),1.8*cos(a),-2.56],[1.154*sin(a),1.154*cos(a),-5.238],.079)
 }
 for(let j=0;j<3;j++)ring(0,0,-2.61-1.31*j,1.77-.33*j,.102,bone,0)
 for(let j=0;j<3;j++)box(steel,0,0,-5.25,2.24,.085,.07,0,0,j*pi/3)
 disc(black,0,0,-5.29,.42,.066,pi/2)
})
disc(dark,-6.45,1.77,-4.8,1.44,.45);disc(bone,-6.45,2.04,-4.8,1.18,.22)
box(steel,-6.45,2.76,-4.8,.64,1.53,.77)
local(-6.45,3.92,-4.8,-.48,()=>{
 add(new T.SphereGeometry(3.74,42,12,0,tau,0,.72),bone,0,-3.74,0)
 ring(0,-.918,0,2.46,.071,steel)
 for(let j=0;j<12;j++)line(gray,[0,0,0],[2.46*sin(j*pi/6),-.918,2.46*cos(j*pi/6)],.04)
 line(dark,[0,0,0],[0,-1.48,0],.092);disc(gray,0,-1.46,0,.26,.27)
 for(let i=1;i<4;i++){
  let v=i*.175
  ring(0,3.74*cos(v)-3.74,0,3.74*sin(v),.028,steel)
 }
 for(let k=0;k<4;k++){
 let a=pi*.5*k
 line(steel,[1.16*sin(a),-.19,1.16*cos(a)],[0,-1.52,0],.037)
 }
 },2.19)
for(let s of [-1,1]){
 for(let j=0;j<4;j++){
 let x=s*(2.87+j*.2)
 line(j%2?gray:steel,[x,1.41,-12.88],[x,1.24,-14.92],.051)
 line(j%2?gray:steel,[x,1.24,-14.92],[x-s*.58,1.15,-15.68],.051)
 }
 for(let i=0;i<12;i++){
 let z=9+i
 box(i%4?gray:dark,s*1.69,1.75-(z-6)*.056,-z,.14,.05,.34)
 }
}
// Service conduits follow the taper of the outer plates.
function serviceBay(x,y,z,w,len){
 local(x,y,z,0,()=>{
 box(black,0,0,0,w,.14,len)
 for(let s of [-1,1]){
 box(steel,s*w*.51,.084,0,.056,.147,len+.14)
 box(gray,0,.093,s*len*.51,w+.08,.105,.066)
 }
 for(let j=0;j<3;j++){
 let X=w*(j-1)*.24
 line(j===1?0x73604a:steel,[X,.114,-len*.45],[X,.114,len*.415],.053)
 for(let a of [-.34,.11,.39])box(dark,X,.124,len*a,.142,.137,.054)
 }
 for(let j=0;j<5;j++){
 let X=(j%2?-.29:.29)*w,Z=(j-2)*len*.17
 box(steel,X,.15,Z,.22,.15,.22)
 box(dark,X,.239,Z,.14,.03,.13)
 }
 })
}
for(let i=0;i<52;i++){
 local(0,0,0,(i+.5)*tau/52,()=>{
 local(0,1.36,8.6,0,()=>{
 if([7,10,17,21,31,35,40,43,46].includes(i))serviceBay(0,.08,.61,.79,2.03)
 if(i%3!==0){
 for(let s of [-1,1])box(i%4?steel:gray,s*.055,.128,1.56,.059,.057,2.58)
 for(let j=0;j<3;j++)box(gray,0,.148,.38+j*.97,.217,.059,.083)
 }
 for(let j=0;j<3;j++)box(i%3?dark:gray,(j-1)*.22,.123,3.85,.17,.082,.36)
 },.141)
 })
}
for(let s of [-1,1]){
 for(let i=0;i<4;i++){
 let x=s*(5.52+i*.17)
 line(i%2?steel:dark,[x,1.84,1.74],[x,1.56,5.96],.062)
 line(steel,[x,1.56,5.96],[x+s*1.36,1.22,7.6],.062)
 }
mark=parts.length
 for(let i=0;i<11;i++){
 let z=-9.25-i*1.07,x=s*(2.73+(22+z)*.467),y=1.7+(z+6)*.056
 box(dark,x,y,z,.285,.107,.57,0,s*.432)
 box(gray,x,y+.06,z,.171,.046,.38,0,s*.432)
 for(let j=0;j<3;j++){
 let X=s*(1.7+j*.1)
 box(i%4===1?steel:gray,X,y-.023,z,.058,.08,1.056,-.056)
 }}
 for(let j=0;j<3;j++){
 line(j===1?gray:steel,[s*1.285,j*.19-.22,-13.32],[s*1.285,j*.19-.22,-21.84],.038)
 }
keep()
 for(let j=0;j<12;j++){
 let A=j*pi/6
 box(steel,s*13.53,1.073*sin(A),1.073*cos(A),.17,.143,.16,-A)
 }
 local(s*9,1.64,0,s*pi/2,()=>{
 for(let k of [-1,1]){
 box(dark,k*1.51,0,0,.37,.12,6,.054)
 for(let j=0;j<22;j++)box(gray,k*1.51,.117-(j-11)*.014,(j-11)*.26,.29,.075,.094)
 }
 },.049)
}
for(let j=0;j<22;j++){
 let a=tau*j/22
 local(11.05,0,-9.48,0,()=>{
 box(j%5?gray:red,0,1.835,1.18,.431,.078,1.13)
 box(j%3?steel:gray,0,1.836,-1.4,.446,.083,1.53)
 for(let z of [-2.3,-1.52,.42,1.84])box(dark,0,1.89,z,.137,.033,.071)
 },0,a)
}
for(let i=0;i<6;i++){
 let x=(i%3-1)*3.33,z=(i<3?5.91:9.12)-abs(x)*.14,y=2.71-.143*Math.hypot(z,x)
 local(x,y,z,0,()=>{
 for(let j=-13;j<=13;j++)box(0x545b61,0,.251,j*.081,2*Math.sqrt(1.34-(j*.081)**2),.024,.017)
 for(let k=0;k<16;k++){
 let a=k*tau/16
 box(gray,1.36*sin(a),.315,1.36*cos(a),.089,.085,.091,0,a)
 }
 },.14)
}
// Small clusters of welds and service covers
for(let i=0;i<132;i++){
 let a=i*2.4,d=3.6+rand()*8.45
 local(0,0,0,a,()=>local(0,2.635-.143*d,d,0,()=>{
 box(steel,0,0,0,.32,.066,.46)
 box(gray,0,.041,0,.263,.034,.382)
 for(let j=0;j<4;j++)box(dark,0,.062,(j-1.5)*.071,.171,.021,.031)
 },.142))
}

// Radial service recesses, clamps and wire runs
function pod(x,y,z){
 local(x,y,z,0,()=>{
 disc(0x201e1e,0,0,0,.972,.129)
 for(let [r,h,w,c] of [[1.01,.073,.048,steel],[.94,.093,.024,gray],[.875,.08,.025,black]])ring(0,h,0,r,w,c)
 for(let i=0;i<24;i++)local(0,0,0,i*tau/24,()=>{
 box(i%3?steel:dark,0,.101,.895,.093,.057,.087)
 if(i%2===0)disc(gray,0,.144,.895,.019,.033)
 })
 for(let i=0;i<4;i++){
 let u=(i-1.5)*.231
 disc(i%2?0x726354:steel,u,.15,0,.087,1.25,pi/2)
 for(let m of [-.52,-.17,.43])disc(graphGray,u,.15,m,.113,.049,pi/2)
 piping(i===1?0xa5774e:0x454749,[[u,.215,-.606],[u-.08,.277,-.375],[u+.12,.278,.12],[u+.066,.225,.58]],.026)
 }
 for(let s of [-1,1]){
 box(steel,s*.607,.14,0,.257,.16,.782)
 for(let j=0;j<6;j++)box(dark,s*.607,.239,j*.103-.282,.19,.035,.05)
 for(let j of [-1,1]){
 let u=s*.456,v=j*.568
 disc(steel,u,.145,v,.151,.142);disc(black,u,.228,v,.099,.041);disc(gray,u,.262,v,.056,.057)
 }}
 },-.056)
}
const graphGray=0x4a4b46
for(let s of [-1,1]){
mark=parts.length
 for(let z of [11.94,16.92])pod(s*(z>14?3.14:4.21),1.715-(z-6)*.056,-z)
 for(let j=0;j<13;j++){
 let z=9+j*.97,x=s*(2.993+(22-z)*.473)
 local(x,0,-z,s*.442,()=>{
 box(0x202225,0,-.052,0,.134,1.176,1.092)
 for(let k=0;k<3;k++){
 box(k%2?steel:graphGray,s*.078,.246-k*.275,0,.09,.09,.966)
 for(let m of [-1,1])box(0x9f988c,s*.145,.246-k*.275,m*.341,.104,.145,.066)
 }
 box(steel,s*.157,.058,-.074,.131,.472,.313)
 for(let k=0;k<4;k++)box(dark,s*.224,.205-.102*k,-.073,.037,.057,.244)
 })
 }
keep()
 for(let j=0;j<8;j++){
 let z=-6.043-j*.929
 local(s*.808,2.06-j*.057,z,0,()=>{
 box(steel,0,0,0,.706,.111,.772)
 box(gray,0,.067,0,.64,.066,.699)
 for(let m of [-1,1])for(let k of [-1,1])disc(dark,k*.261,.104,m*.29,.029,.017)
 if(j%2===0)for(let k=0;k<7;k++)box(dark,0,.111,k*.079-.237,.432,.027,.047)
 },-.056)
 }
mark=parts.length
 for(let j of [-1,1]){
 let x=s*(1.83+.045*j)
 piping(steel,[[x,1.28,-13.42],[x,1.167,-15.09],[x+s*.22,.997,-18.388],[x+s*.54,.883,-19.02]],.034)
 }
keep()
 for(let j=0;j<6;j++){
 let u=s*(5.313+j*.159)
 piping(j%3?steel:0x716456,[[u,1.904,2.33],[u,1.72,4.38],[u+.37*s,1.525,5.56],[u+.51*s,1.386,6.05]],.044)
 }
}
for(let i=0;i<6;i++){
 let x=(i%3-1)*3.33,z=(i<3?5.91:9.12)-abs(x)*.14,y=2.71-.143*Math.hypot(z,x)
 local(x,y,z,0,()=>{
 ring(0,.161,0,1.542,.045,0xb4ac9b)
 for(let j=0;j<14;j++)local(0,0,0,j*tau/14,()=>{
 box(0x393a37,0,.138,1.456,.151,.057,.076)
 box(steel,0,.167,1.465,.084,.043,.082)
 })
 },.14)
}
for(let i=0;i<13;i++)local(0,0,0,(i-6)*.099,()=>{
 for(let j=0;j<3;j++)box(j===2?0x615850:0x857d71,(j-1)*.343,1.016,11.796,.323,.144,1.392,.145)
 for(let j=0;j<9;j++)box(0x343433,(j-4)*.098,1.109,11.704,.051,.031,.94,.145)
})
// Canopy mullions, separate inner liner, side latches and illuminated controls
local(11.05,0,-9.48,0,()=>{
 for(let k=0;k<12;k++){
 local(0,0,0,0,()=>{
 box(0x363636,0,1.44,-2.678,.648,.092,.24)
 for(let j=-2;j<3;j++)box(j%2?0x81acdf:0xffc074,j*.107,1.386,-2.71,.057,.029,.063,0,0,0,j%3!==0)
 box(0x393c3e,0,1.824,-2.417,.85,.136,.161)
 for(let j=-2;j<=2;j++)box(steel,j*.143,1.894,-2.419,.09,.054,.076)
 },0,k*tau/12)
 }
 for(let i=0;i<10;i++)local(0,0,0,0,()=>{
 box(0xacaa9e,0,1.503,-3.906,.134,.098,2.81,-.255)
 box(0x575754,0,1.556,-3.905,.043,.017,2.468,-.255)
 for(let j=0;j<6;j++)box(gray,0,1.881-j*.122,-2.701-j*.485,.081,.057,.076,-.255)
 },0,i*tau/10)
 box(black,0,-.583,-4.137,1.94,.58,1.092)
 for(let i=-6;i<=6;i++){
 box(0x444b50,i*.13,-.263,-4.18,.105,.056,.517)
 for(let j=0;j<3;j++)box(j===0?0xffdbb2:0x8bc4eb,i*.13,-.219,-4.035-j*.087,.06,.022,.033,0,0,0,(i+j)%3!==0)
 }
 for(let s of [-1,1]){
 add(cushion,0x635035,s*.592,-.021,-3.156,.519,.994,.257)
 add(cushion,0x867250,s*.592,.478,-3.156,.485,.243,.286)
 }
 for(let j=0;j<3;j++)ring(0,0,-2.648-1.293*j,1.815-.318*j,.058,steel,0)
})
const glassMat=new T.MeshPhysicalMaterial({color:0x172638,metalness:.36,roughness:.18,transparent:true,opacity:.56,depthWrite:false,side:T.FrontSide})
const canopy=mesh(ship,new T.CylinderGeometry(1.772,1.099,2.656,30),glassMat,11.05,0,-13.39)
canopy.rotation.x=pi/2

mark=parts.length
// Underside docking hardware, service doors and boarding ramp.
for(let s of [-1,1]){
 local(s*7.64,-1.486,-.816,s*.14,()=>{
 box(steel,0,0,0,2.93,.276,5.47)
 for(let i=0;i<8;i++){
 box(i===4?0x948c80:gray,0,-.178,i*.638-2.216,2.71,.129,.597)
 for(let a of [-1,1])box(dark,a*1.21,-.256,i*.638-2.216,.084,.051,.22)
 }
 for(let a of [-1,1]){
 disc(steel,1.463*a,-.164,0,.127,4.88,pi/2)
 for(let n=0;n<6;n++)disc(dark,1.463*a,-.164,n*.817-2,.143,.133,pi/2)
 }
 })
 for(let i=0;i<3;i++){
 let x=s*(3.28+i*.259)
 piping(i===0?steel:graphGray,[[x,-1.89,3.31],[x,-1.8,4.65],[x+s*.723,-1.59,5.69],[x+s*1.02,-1.542,6.94]],.078)
 }
}
const strutPositions=[[0,-8],[-5.75,4.72],[5.75,4.72]]
for(let [x,z] of strutPositions)local(x,-1.54,z,0,()=>{
 disc(0x514e48,0,0,0,1.91,.42);ring(0,-.237,0,1.831,.069,steel)
 disc(0x252723,0,-.235,0,1.49,.147)
 for(let j=0;j<12;j++)local(0,0,0,j*pi/6,()=>{
 box(gray,0,-.29,1.636,.524,.116,.262)
 box(dark,0,-.357,1.636,.212,.034,.128)
 })
})

keep()
bake(ship)
// Three independent trucks in the display model. Hidden during flight.
const gear=group(ship);gear.name='Landing gear'
for(let [x,z] of strutPositions)local(x,0,z,0,()=>{
 disc(dark,0,-2.01,0,1.061,.56)
 for(let i=0;i<7;i++)disc(i%2?steel:0x55534c,0,-2.3-i*.097,0,.836-i*.054,.096)
 disc(0xbbbdba,0,-3.506,0,.393,1.52)
 for(let s of [-1,1]){
 box(gray,s*.898,-2.52,0,.123,1.466,1.947,0,0,-s*.435)
 for(let i=0;i<5;i++)box(dark,s*(.613+.122*i),-1.994-i*.247,0,.18,.093,1.957,0,0,-s*.435)
 line(dark,[s*.661,-2.146,0],[s*.867,-3.41,.499],.153)
 line(steel,[s*.867,-3.41,.499],[s*.406,-4.204,0],.129)
 for(let j of [-1,1]){
 line(0x938270,[s*.649,-2.358,j*.488],[s*.683,-4.294,j*.921],.097)
 disc(steel,s*.726,-4.312,j*.923,.26,.291,0,0,pi/2)
 }
 }
 box(dark,0,-4.356,0,1.77,.48,2.214)
 box(steel,0,-4.683,0,2.242,.199,2.637)
 for(let j=-4;j<=4;j++)box(graphGray,0,-4.83,j*.291,2.139,.096,.232)
 for(let j of [-1,1])box(gray,0,-4.551,j*1.518,2.242,.176,.582,j*.486)
})
bake(gear)
gear.visible=false
// Overall length on the supplied cross section, in metres. Sprites are not geometry.
const shellBounds=new T.Box3()
for(let child of ship.children)if(child.isMesh)shellBounds.expandByObject(child)
const metre=34.52/(shellBounds.max.z-shellBounds.min.z)
ship.scale.setScalar(metre)
ship.updateMatrixWorld(true)

// A static key-light shadow map belongs to the display turntable.
const keySun=scene.children.find(o=>o.isDirectionalLight)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
keySun.position.set(-38,29,-20);keySun.intensity=3.89
keySun.castShadow=true
Object.assign(keySun.shadow.camera,{near:4,far:95,left:-21,right:21,top:21,bottom:-21})
keySun.shadow.mapSize.set(2048,2048);keySun.shadow.bias=-.00014;keySun.shadow.normalBias=.017
keySun.shadow.autoUpdate=false;keySun.shadow.needsUpdate=true
ship.traverse(o=>{if(o.isMesh&&o!==canopy&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}})

const amber=0xffac40,ice=0x7cdeff
function panel(x,y,z,w,h){
 local(x,y,z,0,()=>{
 box(0x242829,0,0,0,w,h,.113)
 let count=w>.87?4:3
 for(let i=0;i<count;i++){
 let W=w/count,X=(i-(count-1)*.5)*W
 box(0x141719,X,0,.06,W-.012,h*.94,.049)
 for(let s of [-1,1])box(0x959799,X+s*(W*.5-.019),h*.412,.089,.009,.009,.013)
 let style=Math.floor(rand()*4)
 for(let j=0;j<5;j++)for(let k=0;k<3;k++){
 let u=X+(k-1)*W*.27,v=h*(j-2)*.154
 let col=[0xfff3c9,0xffbb39,0xff3c26,0x3792ff][Math.floor(rand()*4)]
 if(style===0&&j<3||style===1&&k===0){
 box(0x4c5052,u,v,.095,W*.139,h*.105,.019)
 box(rand()<.5?0xaaa79d:0x323337,u,v+.007,.118,.009,h*.049,.048,.313)
 }else if(style===2&&j%2){
 disc(0x6b6a61,u,v,.109,min(W*.093,.019),.036,pi/2)
 }else{
 let lit=rand()>.52
 box(lit?col:0x38393a,u,v,.099,W*(style===3?.181:.116),h*(style===3?.069:.032),.01,0,0,0,lit)
 }
 }
 }
 })
}

for(let i=0;i<12;i++){
 local(0,0,0,0,()=>{
 box(dark,0,2.45,-1.08,1.377,.19,2.42)
 box(steel,0,2.321,-1.29,1.24,.079,1.89)
 box(0xffedce,0,2.242,-1.92,1.08,.071,.087,0,0,0,true)
 line(black,[0,2.46,-2.15],[0,1.85,-3.74],.095)
 line(steel,[0,2.44,-2.15],[0,1.84,-3.74],.055)
 local(0,2.242,-1.18,0,()=>panel(0,0,0,1.1,1.15),pi/2)
 },0,(i+.5)*pi/6)
}
ring(0,0,-2.16,2.42,.156,dark,0);ring(0,0,-3.74,1.85,.104,black,0)
ring(0,0,-3.72,1.78,.029,steel,0)
for(let i=-3;i<=3;i++)local(i*.63,-1.03+.033*abs(i),-1.94+.065*i*i,-i*.174,()=>{
 box(dark,0,0,0,.67,.76,.46)
 panel(0,.09,.213,.575,.43)
 if(i%2===0){box(0x284555,0,.195,.327,.4,.145,.017,0,0,0,true)
 for(let j=0;j<8;j++)box(ice,(j-3.5)*.043,.18,.34,.025,rand()*.1,.02,0,0,0,true)}
},-.3)
// Work surfaces with inset readouts, dials, toggles and engraved scales.
const instrumentMaps=[]
function instruments(parent,x,y,z,w,h,angle=0){
 let a=document.createElement('canvas');a.width=768;a.height=320
 let c=a.getContext('2d')
 c.fillStyle='#192126';c.fillRect(0,0,768,320)
 c.font='bold 14px monospace';c.textAlign='center'
 for(let i=0;i<6;i++){
 let u=127*i+6
 c.fillStyle='#05080c';c.fillRect(u,5,122,310)
 c.fillStyle='#293139';c.fillRect(u+3,8,116,304)
 c.fillStyle='#adb3ac';c.fillText(['NAV','THRUST','DRIVE','TEMP','AUX','POWER'][i],u+61,29)
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let xx=u+15+j*24,yy=42+k*21
 c.fillStyle='black';c.fillRect(xx,yy,21,17)
 c.fillStyle=rand()>.53?['#ff9850','#ff4435','#96ebff','#fff2bc'][k]:'#484a4a'
 c.fillRect(xx+3,yy+3,15,11)
 }
 c.fillStyle='#050a0e';c.fillRect(u+9,136,104,94)
 c.strokeStyle=i%2?'#67c9f7':'#efac61';c.lineWidth=2;c.beginPath()
 c.arc(u+61,184,36,pi*.76,pi*2.24);c.stroke()
 for(let j=0;j<17;j++){let b=pi*(.76+j*.0925)
 c.beginPath();c.moveTo(u+61+27*cos(b),184+27*sin(b));c.lineTo(u+61+33*cos(b),184+33*sin(b));c.stroke()}
 c.strokeStyle='white';c.beginPath();c.moveTo(u+61,184);c.lineTo(u+34+rand()*57,164);c.stroke()
 c.fillStyle='#bdeaff';c.fillText((rand()*100).toFixed(2),u+61,210)
 for(let j=0;j<4;j++){
 let b=u+16+24*j
 c.fillStyle='#101316';c.fillRect(b,243,18,51)
 c.fillStyle='#8c9190';c.fillRect(b+2,245+rand()*27,14,18)
 }
 }
 let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;instrumentMaps.push(map)
 mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z).rotation.y=angle
}
for(let s of [-1,1]){
 instruments(cabin,s*.71,-.868,-1.477,.75,.323,-s*.176)
 for(let j=0;j<9;j++){
 let x=s*(.27+j*.134)
 box(j%2?steel:black,x,-.718,-1.635,.118,.063,.133)
 line(gray,[x,-.7,-1.625],[x,-.624,-1.58],.012)
 box(j%3?bone:red,x,-.621,-1.58,.052,.033,.046)
 }
 for(let i=0;i<5;i++){
 let a=(i-2)*.44
 line(i%2?dark:steel,[s*(1.76+i*.036),-.371,-2.11],[s*(1.53+i*.036),-.476,-3.2],.026)
 }
}
for(let k=0;k<32;k++){
 let a=tau*k/32
 box(steel,1.825*sin(a),1.825*cos(a),-3.62,.074,.072,.058,0,0,-a)
}
for(let j of [-1,1]){
 for(let i=0;i<4;i++){
 let x=j*(.095+i*.052)
 line(steel,[x,-1.07,-1.448],[x,-.741,-1.306],.011)
 disc(i===0?red:0x141415,x,-.737,-1.302,.032,.046,0,0,pi/2)
 }
 for(let i=0;i<6;i++){
 box(0x616364,j*(.4+.093*i),-.698,-1.529,.074,.036,.059)
 box(i===0?red:0x121416,j*(.4+.093*i),-.668,-1.522,.037,.054,.04)
 }
}
for(let i=0;i<12;i++)local(0,0,0,0,()=>{
 box(steel,0,2.187,-2.106,1.1,.035,.058)
 for(let s of [-1,1]){
 box(black,s*.47,2.146,-1.56,.021,.044,1.12)
 for(let j=0;j<8;j++)box(0x8e8e84,s*.448,2.117,-1-j*.143,.019,.034,.022)
 }
 },0,(i+.5)*pi/6)
for(let s of [-1,1]){
 // Hand grips on the forward console
 local(s*.829,-1.05,-1.13,0,()=>{
 line(steel,[0,-.28,-.253],[0,.022,.064],.042)
 for(let j of [-1,1]){
 line(dark,[0,0,0],[j*.159,.057,0],.036)
 line(black,[j*.159,.057,0],[j*.185,.251,-.032],.039)
 disc(steel,j*.185,.244,-.03,.043,.021)
 disc(red,j*.185,.26,-.03,.026,.012)
 }
 })
 for(let j=0;j<5;j++){
 let x=s*(.23+j*.188)
 box(0x44423f,x,-1.167,-1.42,.175,.284,.142,-.53)
 for(let i=0;i<3;i++){
 let X=x+(i-1)*.042
 disc(steel,X,-1.095,-1.368,.017,.043,pi/2)
 line(0xb9b6a9,[X,-1.09,-1.349],[X,-1.071,-1.294],.009)
 box(i===0?0x6da0ce:0xffd598,X,-1.161,-1.286,.019,.013,.018,0,0,0,i===1)
 }
 }
}
box(0x151c20,0,-.853,-1.482,.486,.359,.183)
box(0x353b3c,0,-.853,-1.376,.427,.295,.046)
const crt=document.createElement('canvas');crt.width=384;crt.height=240
const scope=crt.getContext('2d'),screenMap=new T.CanvasTexture(crt);screenMap.colorSpace=T.SRGBColorSpace
mesh(cabin,new T.PlaneGeometry(.377,.238),new T.MeshBasicMaterial({map:screenMap}),0,-.853,-1.349)
function telemetry(elapsed,thrust,shield){
 scope.fillStyle='#04100f';scope.fillRect(0,0,384,240)
 scope.strokeStyle='#326054';scope.lineWidth=2
 for(let j=0;j<4;j++){scope.beginPath();scope.arc(123,120,23+j*24,0,tau);scope.stroke()}
 for(let i=0;i<12;i++){let a=i*pi/6;scope.beginPath();scope.moveTo(123,120);scope.lineTo(123+95*cos(a),120+95*sin(a));scope.stroke()}
 scope.fillStyle='#87f6b5';scope.font='bold 18px monospace'
 scope.fillText('NAV  01',244,54);scope.fillText('VEL '+Math.round(thrust),244,105);scope.fillText('DEF '+shield,244,166)
 scope.strokeStyle='#8ef8ba';scope.lineWidth=3
 scope.beginPath();scope.moveTo(123,120);scope.lineTo(123+95*cos(elapsed),120+95*sin(elapsed));scope.stroke()
 for(let j=1;j<7;j++)scope.fillRect(120+sin(j*19+elapsed*.14)*j*12,120+cos(j*15+elapsed*.14)*j*12,6,5)
 for(let j=0;j<8;j++){scope.fillStyle=j<shield*.08?'#80edb4':'#23302a';scope.fillRect(245+j*13,178,9,16)}
 screenMap.needsUpdate=true
}
telemetry(0,0,100)

bake(cabin)

// Port-side lounge. Raised upholstery panels have separate piping and rounded seams.
const velvet=0xb8aa91,oxide=0x755141,graphite=0x242727,pewter=0x737372
function piping(c,coords,radius,steps=24){
 const curve=new T.CatmullRomCurve3(coords.map(q=>new V(...q)))
 add(new T.TubeGeometry(curve,steps,radius,8,false),c,0,0,0)
}
function cushionPad(points){
 const contour=new T.Shape()
 let p=points[points.length-1]
 contour.moveTo((p[0]+points[0][0])/2,(p[1]+points[0][1])/2)
 for(let i=0;i<points.length;i++){
 let a=points[i],b=points[(i+1)%points.length]
 contour.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)
 }
 return new T.ExtrudeGeometry(contour,{depth:.026,curveSegments:4,bevelThickness:.021,bevelSize:.01,bevelSegments:4})
}
const padShapes=[
 cushionPad([[-.172,.93],[-.152,.65],[-.081,.63],[-.024,.607],[.138,.636],[.17,.76],[.147,.934]]),
 cushionPad([[-.14,.552],[.047,.599],[.158,.55],[.151,.429],[-.021,.411],[-.15,.452]]),
 cushionPad([[-.16,.023],[-.14,.31],[-.103,.407],[-.047,.315],[-.014,.027]]),
 cushionPad([[-.053,.386],[.144,.384],[.158,.033],[.018,.017],[.005,.246]])]
const hubX=-2.45,hubZ=.62
mark=parts.length
local(hubX,.108,hubZ,pi/2,()=>{
 for(let k=-6;k<=6;k++)local(0,0,0,k*.236,()=>{
 let leather=k%3===0?0xbbae98:0xd0c3aa
 box(graphite,0,.301,-1.416,.374,.41,.618)
 box(0x4b4236,0,.514,-1.41,.37,.104,.638)
 add(cushion,leather,0,.569,-1.425,.335,.143,.686)
 box(0x463e34,0,1.055,-1.739,.422,1.121,.208,-.104)
 local(0,.56,-1.578,0,()=>{
 for(let j=0;j<4;j++)add(padShapes[j],leather,0,0,0,1,1,1)
 add(cushion,dark,.141,.817,.066,.042,.109,.02)
 for(let n=0;n<3;n++)box(pewter,.141,.785+n*.032,.079,.029,.012,.006)
 },-.104)
 box(black,0,1.642,-1.831,.452,.212,.261,-.33)
 local(0,1.656,-1.675,0,()=>{
 for(let j=0;j<4;j++){
 let x=(j-1.5)*.086
 box(graphite,x,0,0,.074,.083,.028)
 if((k+6+j)%3===0)disc(steel,x,0,.036,.025,.052,pi/2)
 else box([0x2494ff,0xb8edff,0xfb4622,0xffae35][(k+6+j)%4],x,.014,.02,.039,.021,.018,0,0,0,rand()>.28)
 }
 },-.32)
 if(abs(k)===6)add(cushion,0x433e39,Math.sign(k)*-.16,.856,-1.44,.146,.777,.706)
 })
 const enclosing=new T.LatheGeometry([[.39,.02],[.4,.05],[.377,.087],[.205,.13],[.198,.77],[.25,.806],[.49,.815],[.598,.87],[.611,.92],[.588,.957],[.512,.997],[.466,1.007]].map(p=>new T.Vector2(...p)),96)
 add(enclosing,0x8b8173,0,0,0)
 for(let y of [.064,.131,.754,.799])ring(0,y,0,y<.11?.375:.211,.016,graphite)
 disc(black,0,1,0,.485,.019)
 for(let i=0;i<12;i++)for(let j=0;j<2;j++){
 const a=i*pi/6,b=a+pi/6,ra=j?.244:.047,rb=j?.463:.242
 add(new T.RingGeometry(ra,rb,10,1,a,b-a),(i+j)%2===0?0xeee8d5:0x121414,0,1.012,0,1,1,1,-pi/2)
 }
 disc(steel,0,1.014,0,.047,.006)
 for(let k=0;k<36;k++)local(0,0,0,k*pi/18,()=>{
 if(k%9>=6)return
 box(black,0,.98,.543,.081,.026,.047,.542)
 for(let j=-1;j<=1;j++)box(k%18<9?0x50bcff:0xfb4023,j*.019,.995,.551,.012,.009,.021,.542,0,0,true)
 })
 for(let i=0;i<4;i++)ring(0,.853+.012*i,0,.584+i*.006,.006,graphite)
})
keep(banquette)
for(let i=-2;i<=2;i++){
 let a=i*.555
 local(hubX,0,hubZ,pi/2+a,()=>{
 box(0x45403b,0,2.484,-2.45,1.49,1.34,.261)
 box(0x201f1b,0,2.588,-2.282,1.161,.932,.121)
 for(let j=-2;j<=2;j++){
 let x=j*.219
 box(j%2?pewter:0x594535,x,2.555,-2.17,.18,.744,.16)
 for(let n=0;n<6;n++)box(n%2?dark:steel,x,2.25+n*.094,-2.064,.145,.048,.082)
 }
 for(let s of [-1,1]){
 piping(s===1?dark:oxide,[[s*.457,2.11,-1.98],[s*.612,2.56,-2.03],[s*.544,3.07,-2.04],[s*.344,3.32,-1.885],[s*.27,3.55,-1.31]],.046)
 }
 box(black,0,1.995,-2.183,1.37,.184,.312)
 if(i%2===0)box(0xffefcf,0,2.013,-1.997,.788,.121,.087,0,0,0,true)
 })
}
// Recessed utility walls, equipment drawers, wrapped conduits
for(let i=2;i<=26;i++)local(0,0,0,i*tau/28,()=>{
 if([7,14,24.5].some(j=>abs(i-j)<1.48))return
 box(0x393735,0,2.19,-5.33,1.28,3.93,.264)
 for(let s of [-1,1])box(0x655e52,s*.553,2.084,-5.097,.127,3.921,.281)
 if(i%5===0||i===14){
 for(let j=0;j<5;j++){
 box(0x817666,0,.538+j*.49,-4.944,.957,.457,.415)
 box(0x282925,0,.592+j*.49,-4.705,.443,.096,.061)
 box(steel,0,.59+j*.49,-4.666,.382,.045,.047)
 }
 }else if(i%3===0){
 local(0,1.4,-4.75,0,()=>panel(0,0,0,.927,1.314))
 box(black,0,.84,-4.62,1.042,.382,.684)
 for(let j=0;j<4;j++)box(steel,0,.726+j*.072,-4.259,.755,.029,.081)
 }else{
 for(let j=0;j<3;j++)add(cushion,j%2?0x948d7f:0x80786b,0,.764+j*.751,-4.973,1.01,.71,.284)
 for(let k=0;k<6;k++)box(black,0,2.753+k*.05,-4.891,.874,.023,.227)
 }
 if(i%4===0){
 for(let k=0;k<3;k++){
 let x=-.424+k*.093
 piping(k===1?0x896046:graphite,[[x,.2,-4.52],[x,.94,-4.648],[x+.204,1.59,-4.505],[x,2.708,-4.585],[x,3.221,-4.235],[x,3.58,-2.401]],.045)
 }}
 box(black,0,3.208,-4.801,1.21,.338,.335)
 if(i%3===1)box(0xffedcc,0,3.17,-4.615,.763,.14,.056,0,0,0,true)
 box(0x413d37,0,3.814,-4.462,1.251,.196,1.556,.57)
 box(0x423f38,0,4.043,-2.653,.216,.354,4.186)
})
for(let j=0;j<5;j++)ring(0,3.383+j*.111,0,4.371-j*.139,.062,j===2?oxide:graphite)
for(let a of [.24,1.042,2.4,3.58,4.75,5.44])local(0,0,0,a,()=>{
 for(let i=-2;i<=2;i++)piping(i===1?oxide:0x39342e,[[i*.121,3.797,-1.46],[i*.127,3.682,-2.85],[i*.159,3.427,-3.542],[i*.168,2.637,-4.521]],.057)
 for(let k=0;k<6;k++)box(steel,0,3.72-k*.041,-1.764-k*.284,.711,.117,.052)
})
disc(0x333535,0,0,0,5.51,.18);disc(0x6e6c66,0,4.48,0,6,.34)

// Connected interior in metres. The bridge shares the actual flight instruments.
function sign(text,x,y,z,w,h,angle=0){
 let a=document.createElement('canvas');a.width=768;a.height=110
 let c=a.getContext('2d');c.fillStyle='#12191d';c.fillRect(0,0,768,110)
 c.fillStyle='#ffe6a4';c.font='bold 65px monospace';c.textAlign='center';c.fillText(text,384,79)
 let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
 mesh(hold,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),x,y,z).rotation.y=angle
}
bake(hold)
// The same sectors describe floor geometry, navigation, lighting, and the deck chart.
// Angles increase clockwise from the bow, +X is starboard.
const delta=tau/16, slope=Math.tan(delta/2),innerWall=5.54,outerWall=8.14,ringR=6.84,ports=[0,4,8,14]
const bridgeX=9.45,bridgeZ=3.62
const cabins=[
 ['前部货梯','FREIGHT LIFT',0xffc666,12.38],
 ['二号前货舱','CARGO 02',0xffac54,13.22],
 ['驾驶舱','FLIGHT DECK',0x75d8ff,13.24],
 ['生命维持舱','LIFE SUPPORT',0x78ebc9,12.22],
 ['右舷气闸','STBD AIRLOCK',0xffb361,12.65],
 ['登船坡道','BOARDING',0xffb361,12.27],
 ['三号后货舱','CARGO 03',0xffad53,12.22],
 ['工程控制室','ENGINEERING',0x64d1ff,12.22],
 ['超空间引擎舱','HYPERDRIVE',0x65baff,12.31],
 ['逃生舱','ESCAPE POD',0xff7148,12.18],
 ['船员舱与厨房','CREW / GALLEY',0xffcc8f,12.25],
 ['盥洗与水循环','WATER SYSTEMS',0x7edfea,12.16],
 ['左舷气闸','PORT AIRLOCK',0xffbc76,12.65],
 ['动力核心舱','POWER CORE',0xff854f,12.24],
 ['通讯与电路舱','COMMS / RELAY',0x64c6ff,12.2],
 ['一号前货舱','CARGO 01',0xffb366,13.22]
]
const coords=(i,d,u=0)=>[sin(delta*i)*d+cos(delta*i)*u,-cos(delta*i)*d+sin(delta*i)*u]
function locate(x,z){
 const i=(Math.round(Math.atan2(x,-z)/delta)+16)%16,a=delta*i
 return [i,x*sin(a)-z*cos(a),x*cos(a)+z*sin(a)]
}
const cabinGroups=[],lightPoints=[],deckPanels=new Map(),storage=0x6a6459,gunmetal=0x3c4446
const shellMaterial=(map,color)=>{
 const key=map+color
 if(!deckPanels.has(key)){
 const t=tex[map]
 deckPanels.set(key,new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.024,roughness:map==='lining'?.85:.61,metalness:map==='lining'?.035:.38,color,side:T.DoubleSide}))
 }
 return deckPanels.get(key)
}
function sheet(p,map,x,y,z,w,h,ry=0,rx=0,color=0xffffff,u=1,v=1){
 let g=new T.PlaneGeometry(w,h),uv=g.attributes.uv
 for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)*u,uv.getY(j)*v)
 let m=mesh(p,g,shellMaterial(map,color),x,y,z);m.rotation.set(rx,ry,0,'YXZ');return m
}
function label(p,text,x,y,z,w,h,ang=0,tint='#f9e3bc'){
 const plane=document.createElement('canvas');plane.width=640;plane.height=104
 const ctx=plane.getContext('2d')
 ctx.fillStyle='#141b20';ctx.fillRect(0,0,640,104);ctx.fillStyle=tint
 ctx.fillRect(8,10,9,84);ctx.fillRect(622,10,9,84)
 ctx.font='bold 54px monospace';ctx.textAlign='center';ctx.fillText(text,320,72,571)
 const t=new T.CanvasTexture(plane);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}),x,y,z).rotation.y=ang
}
function deckTile(g,from,to,y,map,color=0xffffff){
 let geom=new T.BufferGeometry(),pts=[],uv=[]
 for(let [depth,s] of [[from,-1],[from,1],[to,1],[to,-1]]){
 pts.push(depth*slope*s,y,-depth)
 uv.push(depth*slope*s/2.1,(depth-from)/2.1)
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(pts,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex([0,1,2,2,3,0]);geom.computeVertexNormals()
 mesh(g,geom,shellMaterial(map,color))
}
function wallLights(side,y,z,w,light){
 box(black,side,y,z,w+.087,.107,.074)
 box(light,side,y,z+.048,w,.056,.044,0,0,0,true)
}
function opening(p,d,width,isOpen,c,txt,reverse=false){
 const h=3.42,slot=isOpen?1.045:0
 for(let s of [-1,1]){
 let w=width/2-slot
 box(graphite,s*(slot+w/2),h*.5,-d,w+.04,h,.146)
 if(w>.15)for(let sign of [1,-1])sheet(p,'lining',s*(slot+w/2),1.48,-d+sign*.078,w,2.67,sign>0?0:pi,0,0xb7b3ad,.52,1)
 }
 if(!isOpen)return
 box(0x555354,0,2.986,-d,2.13,.873,.18)
 for(let s of [-1,1]){
 box(dark,s*1.005,1.122,-d,.147,2.15,.283)
 box(pewter,s*.956,1.15,-d,.072,2.049,.307)
 for(let f of [-1,1]){
 box(c,s*.989,1.713,-d+f*.164,.036,.571,.029,0,0,0,true)
 for(let j=0;j<4;j++)box(j%2?brass:inkPlate,s*1.029,.344+j*.114,-d+f*.171,.115,.078,.017,0,0,.35)
 }
 box(storage,s*.821,2.332,-d,.566,.16,.289,0,0,-s*.805)
 }
 box(steel,0,2.532,-d,1.427,.121,.285)
 box(inkPlate,0,2.803,-d,1.87,.396,.253)
 label(p,txt,0,2.8,-d+(reverse?-.146:.146),1.78,.278,reverse?pi:0,'#'+c.toString(16).padStart(6,'0'))
 label(p,reverse?'RING   /   01':'MAIN RING',0,2.8,-d+(reverse?.146:-.146),1.78,.278,reverse?0:pi)
}
const inkPlate=0x151a20
function crate(x,y,z,w,h,d,col){
 box(col,x,y+h*.5,z,w,h,d)
 for(let a of [-1,1]){
 box(inkPlate,x,y+h*.5,z+a*d*.509,w*.85,h*.77,.027)
 box(col,x,y+h*.5,z+a*d*.534,w*.78,h*.69,.043)
 for(let t of [-1,1]){
 box(gunmetal,x+t*w*.321,y+h*.5,z,w*.07,h+.061,d+.129)
 box(steel,x+t*w*.321,y+h*.148,z+a*(d*.5+.077),w*.12,.08,.034)
 }
 box(inkPlate,x,y+h*.72,z+a*(d*.5+.074),w*.36,.071,.027)
 box(brass,x-w*.068,y+h*.35,z+a*(d*.5+.074),w*.218,.117,.022)
 }}
function stack(p,i,len){
 const shell=[0x737e79,0x9d6240,0x746659,0x9c9a85,0x68737e]
 for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 let count=1+(j+i+(s===1?1:0))%3
 for(let k=0;k<count;k++)crate(s*(1.217+j*.14),.151+k*.716,-9.316-j*1.04,.882,.653,.891,shell[(j+k+i)%5])
 }
 for(let h of [.36,1.59,2.51])box(steel,s*1.772,h,-10.38,.067,.082,3.81,0,-s*.183)
 }
 for(let k=0;k<2;k++)crate(-.28,.142+k*.784,-len+.667,1.25,.736,1.009,k?0x777462:0xb08c54)
 for(let j=0;j<3;j++){
 disc(0x635849,.81+j*.38,.614,-len+.511,.172,.945)
 for(let y of [.26,.848])disc(pewter,.81+j*.38,y,-len+.511,.18,.055)
 }
 label(p,'CARGO  /  '+(i===15?'01':i===1?'02':'03'),0,2.29,-len+.12,1.96,.33)
}
function tank(x,z,h,c,accent){
 disc(c,x,.157+h*.5,z,.312,h)
 for(let y of [.226,h*.48,h+.069])disc(graphite,x,y,z,.342,.087)
 for(let y of [.321,h-.115])disc(accent,x,y,z,.324,.069)
 disc(steel,x,h+.19,z,.158,.13)
 line(pewter,[x,h+.19,z],[x,2.994,z],.053)
}
function hatch(p,z,tint,type){
 disc(inkPlate,0,1.47,z,1.376,.13,pi/2)
 for(let i=0;i<3;i++)ring(0,1.47,z+.079+i*.066,1.336-i*.172,.089,i===1?storage:steel,0)
 for(let j=-5;j<=5;j++)box(j%2?0x827a6b:0x68645d,j*.168,1.47,z+.116,.159,2*Math.sqrt(.974-j*j*.028),.087)
 for(let s of [-1,1]){
 box(graphite,s*.103,1.47,z+.186,.12,1.857,.096)
 wallLights(s*.623,1.46,z+.224,.316,tint)
 }
 ring(0,1.47,z+.31,.309,.036,brass,0)
 for(let j=0;j<3;j++)box(steel,0,1.47,z+.294,.553,.042,.051,0,0,j*pi/3)
 label(p,type,0,2.928,z+.12,1.99,.271)
}
function machine(p,i,d,color){
 const base=i===8?.836:.632
 for(let s of [-1,1])for(let j=0;j<3;j++){
 const z=-9.44-j*.83,x=s*(1.291+j*.131)
 if(i===13||i===8){
 piping(j===1?oxide:steel,[[x,.14,z],[x,1.33,z],[x*.9,2.33,z],[x*.53,2.79,z-.16],[.14*s,2.926,z-.36]],.089)
 for(let k=0;k<6;k++)disc(dark,x,.53+.192*k,z,.118,.054)
 }else tank(x,z,1.67+.16*j,j%2?storage:pewter,color)
 }
 const z=-d+1.08
 for(let k=0;k<10;k++)local(0,0,z,k*tau/10,()=>{
 const r=base+.172
 for(let y of [.385,2.283]){
 box(steel,0,y,r,.185,.245,.129)
 box(inkPlate,0,y,r+.073,.135,.144,.039)
 for(let m of [-1,1])box(m===1?color:amber,m*.03,y,r+.098,.022,.086,.022,0,0,0,true)
 }
 line(0x856a49,[0,.46,r],[0,2.209,r],.025)
 })
 for(let y of [.64,2.14])flare(p,0,y,z+base+.18,color,1.6,.235)
 for(let j=0;j<18;j++){
 let y=.265+j*.143
 disc(j%4===0?steel:graphite,0,y,z,base*(j%4===0?1.13:1),.11)
 disc(color,0,y+.075,z,base*.983,.037,0,0,0,true)
 }
 for(let k=0;k<8;k++)local(0,0,z,k*tau/8,()=>{
 box(0x474948,0,1.496,base+.03,.093,2.543,.136)
 for(let y of [.521,1.565,2.411])box(gray,0,y,base+.109,.184,.134,.075)
 })
 for(let s of [-1,1])local(s*1.21,1.466,-9.646,-s*1.34,()=>panel(0,0,0,1.026,.54))
 label(p,cabins[i][1],0,2.886,z+.31,2,.254)
}
function bunks(p){
 for(let k=0;k<2;k++){
 let y=.451+k*1.108
 box(0x4a4842,-1.373,y,-10.62,1.075,.134,2.48)
 add(cushion,0xe0d6c1,-1.37,y+.154,-10.62,.937,.184,2.26)
 add(cushion,0xbeb39e,-1.37,y+.315,-11.404,.83,.167,.451)
 add(cushion,0x635543,-1.35,y+.284,-10.242,.92,.132,1.413)
 line(steel,[-.827,y+.354,-9.442],[-.827,y+.354,-10.802],.029)
 box(0xffe3b2,-1.579,y+.855,-10.63,.067,.045,1.484,0,0,0,true)
 }
 for(let a of [-1,1])line(steel,[-.782,.16,-9.86+a*.215],[-.782,2.19,-9.86+a*.215],.025)
 for(let j=0;j<7;j++)box(steel,-.781,.334+j*.261,-9.86,.06,.037,.46)
 box(0x847d6a,1.343,.607,-10.374,.843,.932,2.35)
 box(steel,1.296,1.096,-10.37,.998,.076,2.416)
 for(let j=0;j<4;j++){
 box(inkPlate,.91,.59,-9.57-j*.536,.053,.67,.484)
 box(gray,.866,.753,-9.57-j*.536,.053,.061,.274)
 disc(j%2?bone:steel,1.11,1.244,-9.67-j*.271,.094,.216)
 disc(black,1.11,1.354,-9.67-j*.271,.075,.012)
 }
 disc(black,1.239,1.14,-11.061,.302,.026)
 piping(steel,[[1.54,1.15,-11.141],[1.54,1.46,-11.141],[1.33,1.45,-11.141],[1.33,1.391,-11.141]],.025)
 for(let j=-2;j<=2;j++){
 box(storage,j*.669,1.383,-11.932,.642,2.445,.35)
 box(inkPlate,j*.669,1.75,-11.741,.396,.127,.031)
 box(steel,j*.669,1.75,-11.712,.226,.061,.047)
 box(j===1?amber:ice,j*.669+.153,1.75,-11.714,.038,.068,.034,0,0,0,true)
 line(steel,[j*.669+.196,1.106,-11.676],[j*.669+.196,1.406,-11.676],.023)
 for(let y of [1.112,1.401])box(dark,j*.669+.196,y,-11.711,.077,.06,.084)
 label(p,'LKR  0'+(j+3),j*.669,2.192,-11.74,.397,.097)
 for(let k=0;k<5;k++)box(dark,j*.669,.462+k*.062,-11.736,.445,.028,.034)
 }
 label(p,'MESS   /   CREW',0,2.744,-11.69,2,.299)
}
function station(p,i,d){
 for(let s of [-1,1]){
 local(s*1.387,1.571,-10.12,-s*1.361,()=>{
 box(dark,0,0,-.15,2.541,2.712,.302)
 for(let x of [-.626,.626])panel(x,.166,0,1.16,.791)
 box(steel,0,-.447,.136,2.5,.089,.328)
 for(let j=0;j<12;j++)box(gray,(j-5.5)*.186,.962,.034,.133,.208,.123)
 })
 }
 box(graphite,0,.721,-d+.818,2.628,1.128,1.24)
 box(steel,0,1.316,-d+.818,2.777,.089,1.318)
 for(let s of [-1,1])instruments(p,s*.616,1.828,-d+.606,1.152,.695)
 label(p,i===14?'RELAY  /  14':'ENGINEERING',0,2.498,-d+.661,2.39,.351)
 for(let k=0;k<6;k++){
 let x=(k-2.5)*.328
 box(black,x,1.372,-d+1.15,.269,.053,.338)
 for(let j=0;j<3;j++)box(j===0?ice:amber,x+(j-1)*.065,1.41,-d+1.14,.037,.021,.078,0,0,0,true)
 }
}
function utilities(p,i,d,c){
 if(i===0){
 for(let j=0;j<9;j++)box(0x9e7951,0,.143,-9.58-j*.254,2.526,.053,.224)
 for(let s of [-1,1]){
 for(let n=0;n<4;n++)box(n%2?black:brass,s*1.228,.168,-9.71-n*.54,.163,.022,.49)
 box(steel,s*1.56,1.58,-10.581,.161,2.961,.215)
 for(let j=0;j<10;j++)box(black,s*1.56,.423+j*.242,-10.581,.186,.083,.234)
 }
 label(p,'FREIGHT   /   01',0,2.44,-d+.207,2.334,.369)
 for(let k=0;k<11;k++)box(k%2?pewter:storage,0,.33+k*.178,-d+.198,3.238,.172,.16)
 }else if(i===11){
 for(let j=0;j<3;j++)tank(-1.381,-9.74-j*.915,1.938,0x8ba5ac,c)
 box(gray,1.46,.625,-10.19,.789,.976,1.832)
 box(steel,1.428,1.127,-10.19,.909,.092,1.939)
 disc(black,1.376,1.189,-10.162,.311,.016)
 piping(pewter,[[1.621,1.173,-10.142],[1.61,1.525,-10.13],[1.357,1.49,-10.11],[1.355,1.412,-10.11]],.031)
 box(0x597383,1.752,1.914,-10.275,.052,.948,1.253)
 box(0xeafaff,1.694,2.45,-10.29,.059,.083,1.275,0,0,0,true)
 add(cushion,bone,0,.445,-11.594,.81,.59,.734)
 disc(0x323434,0,.754,-11.55,.313,.03);ring(0,.807,-11.55,.281,.053,gray)
 label(p,'WATER RECOVERY',0,2.16,-d+.23,2,.253)
 }else if(i===5){
 for(let j=0;j<17;j++)box(gunmetal,0,.125,-8.55-j*.2,1.969,.045,.178)
 for(let s of [-1,1]){
 line(steel,[s*1.185,.97,-8.78],[s*1.185,.97,-11.976],.044)
 for(let j=0;j<4;j++)line(pewter,[s*1.185,.12,-8.885-j*.95],[s*1.185,.97,-8.885-j*.95],.033)
 box(amber,s*.934,.163,-10.304,.053,.025,3.336,0,0,0,true)
 }
 box(graphite,0,1.427,-d+.16,3.447,2.651,.21)
 for(let s of [-1,1]){
 box(storage,s*.761,1.476,-d+.311,1.469,2.257,.137)
 for(let j=0;j<7;j++)box(j%2?black:brass,s*.627,.81+j*.186,-d+.398,.399,.154,.023,0,0,-.31*s)
 }
 label(p,'RAMP  /  SEALED',0,2.807,-d+.394,2.342,.286)
 }else{
 hatch(p,-d+.215,c,i===9?'POD   /  09':i===4?'STBD   /   04':'PORT   /   12')
 for(let s of [-1,1]){
 if(i===9){
 for(let j=0;j<2;j++){
 let z=-9.746-j*.946
 add(cushion,storage,s*1.347,.66,z,.779,.341,.873)
 add(cushion,oxide,s*1.633,1.32,z,.233,1.16,.825)
 for(let k of [-1,1])box(black,s*1.468,1.35,z+k*.194,.091,1.106,.079)
 }
 }else{
 tank(s*1.416,-10.931,1.816,pewter,brass)
 local(s*1.33,1.632,-9.463,-s*1.35,()=>panel(0,0,0,.722,.778))
 }
 }
 }
}
function room(p,i){
 let [cn,en,c,d]=cabins[i],length=d-outerWall
 deckTile(p,outerWall-.03,d,.121,'grating')
 deckTile(p,outerWall,d,3.26,'alloy',0xa9a398)
 for(let s of [-1,1]){
 let z=-(d+outerWall)/2
 local(-s*z*slope,0,z,-s*delta/2,()=>{
 box(storage,0,1.708,0,.105,3.369,length*1.052)
 box(pewter,-s*.093,2.835,0,.168,.198,length)
 for(let j=0;j<3;j++)disc(j===1?0x796354:dark,-s*(.229+j*.103),2.888,0,.053,length,pi/2)
 })
 sheet(p,'alloy',-s*z*slope-s*.074,1.428,z,length,2.631,-s*(pi/2+delta/2),0,0xd9cebb,1.84,1)
 box(black,s*.713,3.112,z,.297,.169,length*.746)
 box(c,s*.713,3.007,z,.154,.039,length*.653,0,0,0,true)
 }
 box(gunmetal,0,1.612,-d,d*slope*2+.07,3.42,.143)
 sheet(p,'alloy',0,1.582,-d+.077,d*slope*2,2.905,0,0,0xc5beb5,2,1)
 if([1,6,15].includes(i))stack(p,i,d)
 else if(i===10)bunks(p)
 else if([8,13,3].includes(i))machine(p,i,d,c)
 else if(i===7||i===14)station(p,i,d)
 else utilities(p,i,d,c)
}
function buildBend(p){
 // Clip the diagonal connecting tube against the cockpit's transverse rear bulkhead.
 for(let [h,key] of [[.119,'grating'],[3.26,'lining']]){
 const g=new T.BufferGeometry(),pts=[],uv=[]
 for(let [x,d] of [[-1.51,8.1],[1.51,8.1],[1.51,13.95],[.50,14.96],[-1.51,12.95]]){
 pts.push(x,h,-d);uv.push(x/2,d/2)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex([0,1,2,0,2,3,0,3,4]);g.computeVertexNormals();mesh(p,g,shellMaterial(key,0xc2bab5))
 }
 for(let s of [-1,1]){
 let end=s===-1?12.94:14.0
 let len=end-8.049,z=-8.05-len/2
 box(dark,s*1.508,1.575,z,.172,3.467,len)
 sheet(p,'lining',s*1.415,1.526,z,len,2.912,-s*pi/2,0,0xb0a999,len*.5,1)
 for(let h of [.386,2.578])box(steel,s*1.332,h,z,.146,.116,len)
 }
 local(1.01,0,-14.45,pi/4,()=>{
 box(steel,0,1.61,0,.174,3.41,1.54)
 for(let j=0;j<8;j++)box(j%2?dark:brass,-.108,.58+.133*j,0,.062,.086,1.19,.24)
 box(black,-.128,1.94,0,.111,.54,1.301)
 })
 label(p,'◀ FLIGHT DECK',.855,1.942,-14.31,1.206,.244,-pi/4)
 for(let z of [-8.797,-9.85,-10.91,-12.01,-13.11]){
 box(black,0,3.066,z,2.921,.191,.338)
 box(0xffe8c6,0,2.955,z,1.768,.048,.157,0,0,0,true)
 }
}
const contactMat=new T.MeshBasicMaterial({map:glowTex,color:0x030509,transparent:true,opacity:.91,depthWrite:false})
function contact(parent,x,z,w,d,h=.131){
 mesh(parent,new T.PlaneGeometry(w,d),contactMat,x,h,z).rotation.x=-pi/2
}
const deckLamps=[]
for(let i=0;i<16;i++){
 const p=group(hold),a=i*delta,[cn,en,c,d]=cabins[i],open=ports.includes(i)
 p.name=cn;p.rotation.y=-a;cabinGroups.push(p)
 deckTile(p,innerWall-.1,outerWall+.003,.115,'grating',0xfaf7f2)
 deckTile(p,innerWall,outerWall,3.246,'lining',0xb1a99b)
 opening(p,innerWall,innerWall*2*slope,open,0xffdb96,'MAIN HOLD',true)
 opening(p,outerWall,outerWall*2*slope,true,c,String(i+1).padStart(2,'0')+' '+en)
 if(open){
 sheet(p,'grating',0,.111,-4.919,2.186,1.394,0,-pi/2)
 for(let s of [-1,1])box(steel,s*1.127,1.813,-5.045,.134,3.56,1.096)
 }
 for(let s of [-1,1]){
 let r=ringR+s*.951
 box(black,0,.122,-r,2*r*slope,.019,.137)
 for(let k=-3;k<=3;k++)box(k===0?c:pewter,k*r*slope/3.5,.136,-r,.222,.017,.048,0,0,0,k===0)
 box(storage,0,2.989,-r,.41+2*r*slope,.415,.526,-s*.637)
 box(black,0,2.918,-r+s*.246,2*r*slope,.133,.108)
 box(i%4===0?0xffe0ae:0xeffbff,0,2.859,-r+s*.29,1.02,.074,.116,0,0,0,true)
 for(let j=0;j<3;j++)disc(j===1?oxide:graphite,0,3.047,-ringR+s*(.23+j*.122),.052,2*r*slope,0,0,pi/2)
 }
 for(let j of [-1,1]){
 let x=j*1.383
 box(graphite,x,1.67,-7.912,.211,2.99,.211)
 box(steel,x,1.823,-7.775,.152,.788,.106)
 for(let k=0;k<4;k++)box(c,x,1.529+k*.102,-7.702,.069,.062,.029,0,0,0,true)
 }
 local(0,0,0,delta/2,()=>{
 for(let j=-5;j<=5;j++){
 let b=j*.291
 box(j%2?0x887967:0x675e52,0,1.505+1.497*cos(b),-6.967+1.178*sin(b),.265,.134,.433,b)
 }
 box(steel,0,1.031,-5.823,.266,1.186,.123)
 box(steel,0,1.031,-8.114,.266,1.186,.123)
 })
 // Recessed service ducts along the inner radius, individual couplings and floor lights
 if(!open){
 for(let k=0;k<3;k++){
 let y=.344+k*.106
 disc([graphite,oxide,steel][k],0,y,-5.731,.045,2.218,0,0,pi/2)
 for(let j of [-.86,-.36,.36,.86])disc(j<0?pewter:dark,j,y,-5.731,.06,.066,0,0,pi/2)
 }
 for(let s of [-1,1]){
 box(black,s*.61,.775,-5.662,.59,.133,.085)
 box(0xffd5a0,s*.61,.779,-5.72,.443,.054,.037,0,0,0,true)
 flare(p,s*.61,.774,-5.81,0xffbe71,.69,.19)
 }
 }
 for(let s of [-1,1]){
 contact(p,s*1.076,-9.872,2.86,5.49)
 contact(p,s*1.291,-7.86,1.09,1.141)
 flare(p,s*.937,1.976,-7.938,c,.664,.143)
 }
 if(i!==2)contact(p,0,-d+.34,4.82,3.54)
 if([8,13,3].includes(i))contact(p,0,-d+1.08,3.826,3.826)
 if(i===2)buildBend(p);else room(p,i)
 let [x,z]=coords(i,ringR),[rx,rz]=coords(i,10.284)
 deckLamps.push([x,2.49,z,i%4===0?0xffce97:0xbde2ff,5.22],[rx,2.682,rz,c,10.92])
 bake(p)
}
// Central access trunk, observation seats above and below the main deck
const shaft=group(hold)
shaft.name='Central access'
for(let k=0;k<14;k++){
 let a=k*delta+1.5*delta
 local(0,0,0,a,()=>{
 box(gunmetal,0,1.781,1.004,.421,3.441,.136)
 for(let y of [.435,1.45,2.678])box(storage,0,y,1.085,.328,.713,.083)
 box(0x94e5ff,0,2.917,1.132,.218,.049,.02,0,0,0,true)
 })
}
for(let s of [-1,1]){
 line(steel,[s*.304,.126,-.41],[s*.304,3.482,-.41],.048)
 box(brass,s*.566,1.48,.869,.069,2.715,.112)
}
for(let j=0;j<12;j++)box(steel,0,.267+.275*j,-.421,.61,.042,.069)
disc(graphite,0,.116,0,.948,.052)
ring(0,.159,0,.87,.027,brass)
label(shaft,'01   /   LIFT',0,2.987,1.144,1.07,.187)
bake(shaft)
const bubbles=[]
for(let side of [1,-1]){
 const g=group(hold,0,side*4.52,0);g.name=side>0?'Upper station':'Lower station'
 bubbles.push(g)
 disc(graphite,0,.043,0,1.872,.16);disc(steel,0,2.88,0,1.86,.21)
 for(let k=0;k<16;k++)local(0,0,0,k*delta,()=>{
 box(storage,0,1.473,-1.808,.098,2.741,.114)
 box(graphite,0,.466,-1.746,.752,.78,.176)
 box(steel,0,2.635,-1.753,.728,.39,.164)
 box(k%2?ice:amber,0,2.43,-1.63,.352,.033,.041,0,0,0,true)
 if(k%4===0)panel(0,1.009,-1.493,.662,.354)
 })
 for(let y of [.87,2.407])ring(0,y,0,1.735,.075,steel)
 ring(0,.154,0,.912,.028,brass)
 label(g,side===1?'UPPER DECK':'LOWER DECK',0,2.645,-1.615,1.17,.157)
 bake(g)
}
const deckFills=Array.from({length:3},()=>{let q=new T.PointLight(0xffdda7,0,5.22);hold.add(q);return q})
deckLamps.push([0,2.4,0,0xffdda8,5.3],[9.45,2.73,-10.45,0xffcf95,6.6],[9.45,2.9,-13.79,ice,7.3])
function deckLight(x,z){
 const near=deckLamps.map(q=>[q,(x-q[0])**2+(z-q[2])**2]).sort((a,b)=>a[1]-b[1])
 deckFills.forEach((l,i)=>{
 let [[u,y,v,c,p],d]=near[i]
 l.position.set(u,y,v);l.color.setHex(c);l.intensity=level?0:p*clamp(1-d/19,0,1)*clamp((near[3][1]-d)/2.35,0,1)
 })
 if(level){deckFills[0].position.set(.2,4.52*level+2.39,0);deckFills[0].color.setHex(0xb2deff);deckFills[0].intensity=6}
}

const bridge=group(hold,bridgeX,0,bridgeZ)
bridge.name='Cockpit'
for(let z of [-13.82]){
 ring(0,1.52,z,1.59,.235,dark,0)
 ring(0,1.52,z+.21,1.56,.104,gray,0)
 ring(0,1.52,z-.21,1.56,.104,gray,0)
 for(let i=0;i<20;i++){
 let a=tau*i/20
 local(0,1.52,z,0,()=>{
 box(i%5?bone:brass,0,1.528,0,.426,.224,.55)
 box(dark,0,1.421,0,.298,.043,.18)
 },0,a)
 }
 box(steel,0,3.78,z,4.62,1.07,.33)
 for(let s of [-1,1]){
 box(steel,s*2.15,1.65,z,1.49,3.42,.352)
 for(let i=0;i<9;i++)box(i%2?brass:black,s*1.469,1.1+i*.132,z+.23,.15,.083,.073,0,0,.38)
 }
}

box(dark,0,.01,-17.38,5,.191,6.94)
for(let i=0;i<32;i++)box(i%5?steel:gray,0,.111,-14.1-i*.209,4.88,.028,.198)
for(let i=0;i<12;i++)local(0,1.81,-15.52,0,()=>{
 box(steel,0,2.478,0,1.39,.21,3.76)
 box(dark,0,2.341,0,1.17,.177,3.43)
 for(let j=0;j<6;j++)box(0x5a5952,0,2.229,j*.52-1.39,1.123,.084,.46)
 if(i===1||i===11||i===0)box(0xfff1dc,0,2.163,0,.126,.068,3.29,0,0,0,true)
},0,i*tau/12)
for(let s of [-1,1]){
 for(let i=0;i<3;i++){
 let z=-14.95-i*1.22
 local(s*2.152,1.68,z,-s*pi/2,()=>{
 box(black,0,0,0,1.23,1.94,.264)
 panel(0,.38,.141,1.077,.68)
 panel(0,-.397,.141,1.077,.64)
 })
 instruments(bridge,s*1.89,1.257,z,1.06,.451,-s*pi/2)
 }
 for(let j=0;j<2;j++){
 let x=s*(j?.959:1.219),z=j?-17.93:-15.68,c=j?0x936d4a:0x515d5f
 disc(black,x,.261,z,.376,.291);disc(steel,x,.47,z,.165,.31)
 box(0x26282b,x,.59,z,.808,.166,.866)
 for(let k of [-1,1]){
 line(dark,[x+k*.369,.52,z+.478],[x+k*.369,1.59,z+.565],.03)
 for(let i=0;i<4;i++)box(gray,x+k*.282,.969+i*.15,z+.567,.032,.034,.034)
 }
 for(let i=0;i<5;i++)box(black,x-.18+.09*i,1.072,z+.544,.043,.154,.057)
 add(cushion,c,x,.733,z,.762,.186,.797)
 box(dark,x,1.158,z+.353,.859,1.072,.201,.122)
 for(let i=0;i<5;i++)add(cushion,c,x,.9+.162*i,z+.228+i*.021,.721,.147,.242,.122)
 add(cushion,c,x,1.73,z+.418,.651,.333,.31)
 for(let a of [-1,1]){
 box(black,x+a*.413,.886,z,.085,.374,.558)
 box(c,x+a*.413,1.081,z,.124,.091,.693)
 }
 for(let i=0;i<3;i++)box(steel,x,1.46-i*.094,z+.536,.496,.039,.04)
 box(steel,x,1.072,z+.49,.55,.29,.082)
 }
}

const flightdeck=group(bridge,0,1.81,-18.74)
for(let node of cabin.children)if(!node.isLight)flightdeck.add(node.clone())
// Backing shell joins the corridor and the glazed nose.
add(new T.CylinderGeometry(2.86,2.86,6.6,48,1,true),black,0,1.81,-17.27,1,1,1,pi/2)
box(black,0,.463,-20.57,4.23,1.376,.32)
box(steel,0,.642,-20.29,3.74,.571,.067)
for(let side of [-1,1]){
 box(black,side*2.333,1.81,-13.921,1.89,5.47,.21)

 for(let i=0;i<3;i++){
 line(i%2?steel:dark,[side*(1.44+.08*i),2.995,-14],[side*(1.44+.08*i),2.995,-17.98],.059)
 }
}
for(let i=0;i<12;i++)local(0,1.81,-17.44,0,()=>{
 box(dark,0,2.23,0,1.18,.119,.24)
 box(gray,0,2.164,0,.72,.034,.062)
 },0,i*tau/12)

bake(bridge)
disc(black,0,3.98,0,1.51,.341)
disc(steel,0,3.751,0,1.32,.127)
disc(0xffe3bf,0,3.665,0,1.147,.067,0,0,0,true)
for(let i=0;i<4;i++)ring(0,3.625,0,.31+i*.238,.016,dark)
for(let i=0;i<14;i++)local(0,0,0,tau*i/14,()=>{
 line(steel,[0,3.612,0],[0,3.612,1.21],.018)
 box(dark,0,4.06,-2.55,.271,.156,1.97)
 for(let j=-1;j<2;j++)line(j===0?gray:dark,[j*.091,3.947,-1.49],[j*.091,3.947,-3.48],.046)
})

function floorPanel(){
 let sheet=document.createElement('canvas');sheet.width=sheet.height=1024
 let c=sheet.getContext('2d')
 c.fillStyle='#15191e';c.fillRect(0,0,1024,1024)
 for(let x=0;x<4;x++)for(let y=0;y<3;y++){
 let u=x*256,v=y*342
 c.fillStyle='#70747a';c.fillRect(u+3,v+3,250,336)
 c.fillStyle=['#45494e','#494c52','#4a5058'][(x+y)%3];c.fillRect(u+8,v+8,242,326)
 for(let k=0;k<11;k++)for(let j=0;j<3;j++){
 let a=u+21+j*74,b=v+24+k*27
 c.fillStyle='#747579';c.fillRect(a,b,62,13);c.fillStyle='#252b31';c.fillRect(a,b,62,10)
 }
 for(let a of [15,241])for(let b of [16,324]){
 c.fillStyle='#1d2227';c.beginPath();c.arc(u+a,v+b,5,0,tau);c.fill()
 c.fillStyle='#878380';c.fillRect(u+a-2,v+b-2,4,4)
 }}
 for(let k=0;k<130000;k++){c.fillStyle=rand()<.5?'#fff1':'#0002';c.fillRect(rand()*1024,rand()*1024,2,2)}
 let map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,3);map.anisotropy=4
 let mat=new T.MeshStandardMaterial({map,roughness:.74,metalness:.26})
 let floor=mesh(hold,new T.CircleGeometry(5.17,70),mat,0,.112,0);floor.rotation.x=-pi/2
 for(let i=0;i<3;i++)ring(0,.115,0,2.21+i*1.057,.022,steel)
}
floorPanel()
for(let i=0;i<4;i++){
 let m=new T.MeshBasicMaterial({map:glowTex,transparent:true,color:0x080b0f,depthWrite:false,opacity:.88})
 let shadow=mesh(bridge,new T.PlaneGeometry(2.96,2.96),m,i<2?-1.1:1.1,.139,i%2?-15.68:-17.93)
 shadow.rotation.x=-pi/2
}
mesh(hold,new T.PlaneGeometry(5.9,5.9),new T.MeshBasicMaterial({map:glowTex,color:0x000000,transparent:true,depthWrite:false}),hubX,.143,hubZ).rotation.x=-pi/2

bake(hold)

flare(hold,hubX,1.145,hubZ+.541,0x369dff,.36,.51)
const rimLight=new T.PointLight(0x75c8ff,.64,1.9)
rimLight.position.set(hubX+.5,1.32,hubZ+.52);hold.add(rimLight)
for(let x of [-2,2]){let l=new T.PointLight(x<0?0xffbd73:0x99cafa,x<0?14:8,8);l.position.set(x,2.98,.33);hold.add(l)}
let rocks=[]
const rockG=new T.IcosahedronGeometry(1,2),vert=rockG.attributes.position
for(let i=0;i<vert.count;i++){
 let v=new V().fromBufferAttribute(vert,i),a=.95+.16*sin(v.x*7+v.z)*sin(v.y*6)+.083*sin(v.z*31+v.x*12);v.multiplyScalar(a);vert.setXYZ(i,v.x,v.y,v.z)
}
rockG.computeVertexNormals()
const rockMat=new T.MeshStandardMaterial({color:0x696364,map:tex.metal,flatShading:true})
for(let i=0;i<99;i++){
 let a=i*2.4,d=85+rand()*370,size=1.1+rand()**3*13
 let o=mesh(scene,rockG,rockMat,cos(a)*d,(rand()-.5)*247,sin(a)*d)
 o.scale.set(size*1.21,size*.78,size);o.rotation.set(rand()*4,rand()*5,rand()*6);rocks.push(o)
}
const initialRocks=rocks.map(o=>o.position.clone())
const drone=new T.Group()
add(new T.IcosahedronGeometry(3.6,1),gray,0,0,0)
for(let i=0;i<3;i++)local(0,0,0,0,()=>{
 box(steel,0,4.06,0,1.26,3.81,1.89)
 box(red,0,5.63,0,3.21,1.39,3.89)
 box(0xff4334,0,6.28,0,2.73,.28,3.08,0,0,0,true)
},0,i*tau/3)
disc(0xff4926,0,0,3.08,1.82,.91,pi/2,0,0,true);bake(drone)
flare(drone,0,0,3.7,0xff2800,12)
const ui=$('hud'),pen=ui.getContext('2d')
let mode='model',az=2.55,alt=.55,zoom=1,dirty=true,width,height,paused=false,cockpit=false,
 speed=0,hp=100,kills=0,wave=1,fireTime=0,flash=0,yaw=0,pitch=0,roll=0,boost=1,clock=0,
 keys={},firing=false,stick=[0,0],foes=[],shots=[],effects=[],sound=true,audio=null,playing=false
const player=new V(),forward=new V(),right=new V(),up=new V(),rotation=new T.Quaternion()
const laser=new T.CylinderGeometry(.21,.21,7.5,6),beam=basic(0xafffff),hostile=basic(0xff702f),sparkG=new T.OctahedronGeometry(1),hot=basic(0xffbc52)
function tone(f,to,duration,volume=.055,type='sine'){
 if(!sound||!audio)return
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+duration)
 g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+duration)
}
function unlock(){if(!audio&&window.AudioContext)audio=new AudioContext();audio?.resume()}
const walker=group(hold),suit=group(walker),chest=group(suit,0,.86,0)
const rust=0xce591e,boots=0x211e1c,cloth=0x394951
const fabric=new Map()
function wearable(p,g,c,x,y,z,w,h,d){
 if(!fabric.has(c))fabric.set(c,new T.MeshStandardMaterial({color:c,roughness:.63,metalness:.083}))
 let o=mesh(p,g,fabric.get(c),x,y,z);o.scale.set(w,h,d);return o
}
const soft=(p,...a)=>wearable(p,ball,...a),hard=(p,...a)=>wearable(p,boxG,...a),band=(p,...a)=>wearable(p,cylG,...a)
soft(chest,rust,0,.27,0,.233,.359,.164)
soft(chest,rust,0,.415,0,.269,.143,.175)
soft(chest,cloth,0,.024,0,.194,.129,.15)
band(chest,boots,0,.088,0,.213,.074,.171)
band(chest,steel,0,.545,0,.165,.091,.148)
band(chest,black,0,.59,0,.15,.053,.154)
const head=group(chest,0,.741,0)
soft(head,bone,0,0,0,.197,.203,.195)
soft(head,black,0,-.006,-.061,.195,.144,.177)
soft(head,0x664221,0,.013,-.111,.176,.102,.135)
hard(head,dark,0,-.089,-.197,.174,.098,.089)
for(let s of [-1,1]){
 band(head,steel,s*.188,-.026,0,.069,.031,.068).rotation.z=pi/2
 band(head,rust,s*.206,-.026,0,.049,.02,.049).rotation.z=pi/2
 for(let i=-3;i<11;i++){
 let a=i*.178
 hard(head,rust,s*.041,.189*sin(a),.189*cos(a),.036,.039,.012).rotation.x=-a
 }
 hard(chest,bone,s*.132,.337,.135,.069,.414,.064).rotation.z=-s*.084
 hard(chest,gray,s*.142,.33,-.137,.064,.343,.067).rotation.z=-s*.115
 hard(chest,cloth,s*.193,.071,.016,.084,.134,.159)
}
hard(chest,black,0,.324,.179,.29,.354,.113)
hard(chest,gray,0,.317,.244,.265,.318,.045)
hard(chest,0x364049,0,.347,.272,.207,.196,.021)
for(let i=0;i<4;i++)hard(chest,i===3?amber:steel,0,.289+i*.036,.29,.164,.013,.012)
for(let i=0;i<3;i++)hard(chest,[red,bone,ice][i],(i-1)*.052,.207,.269,.036,.034,.02)
hard(chest,cloth,0,.319,-.165,.244,.243,.091)
for(let i=0;i<5;i++)hard(chest,i%2?steel:bone,(i-2)*.041,.33,-.219,.025,.094,.03)
const joints=[]
for(let s of [-1,1]){
 let leg=group(suit,s*.099,.888,0),shin=group(leg,0,-.403,0),arm=group(chest,s*.233,.425,0),hand=group(arm,0,-.282,0)
 soft(leg,rust,0,-.179,0,.104,.259,.117)
 band(leg,cloth,0,-.237,0,.108,.058,.111)
 hard(leg,rust,s*.085,-.172,.018,.069,.168,.139)
 soft(shin,rust,0,-.093,0,.086,.179,.093)
 hard(shin,cloth,0,-.02,-.076,.145,.148,.064)
 band(shin,boots,0,-.292,0,.087,.277,.086)
 band(shin,cloth,0,-.179,0,.097,.074,.097)
 soft(shin,boots,0,-.423,-.041,.093,.068,.152)
 hard(shin,black,0,-.461,-.045,.155,.036,.24)
 soft(arm,rust,s*.025,-.12,0,.089,.197,.09)
 band(arm,bone,s*.025,-.077,0,.092,.063,.091)
 soft(hand,rust,s*.03,-.068,0,.074,.158,.078)
 band(hand,boots,s*.03,-.199,0,.073,.12,.074)
 soft(hand,boots,s*.03,-.276,0,.067,.101,.068)
 joints.push({leg,shin,arm,hand,s})
}
const helmetTrim=new T.MeshStandardMaterial({color:0x343735,roughness:.65,metalness:.21})
function tubePart(parent,path,radius,mat=helmetTrim){
 mesh(parent,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>new V(...p))),19,radius,7,false),mat)
}
for(let s of [-1,1]){
 tubePart(chest,[[s*.135,.31,.177],[s*.167,.49,.119],[s*.155,.538,0],[s*.148,.457,-.123],[s*.121,.306,-.162]],.026,new T.MeshStandardMaterial({color:0xede4d0}))
 hard(chest,boots,s*.126,.408,.237,.035,.162,.026)
 hard(chest,steel,s*.127,.447,.26,.021,.021,.021)
 hard(chest,steel,s*.127,.37,.26,.021,.021,.021)
 hard(chest,boots,s*.109,.091,.173,.077,.111,.054)
 hard(chest,steel,s*.111,.091,.203,.06,.039,.012)
 band(head,black,s*.221,-.026,0,.035,.016,.035).rotation.z=pi/2
 band(head,steel,s*.231,-.026,0,.018,.014,.018).rotation.z=pi/2
 for(let k=0;k<4;k++){
 let a=.624+.106*k
 hard(head,dark,s*.151*sin(a),-.061,.173*cos(a),.011,.032,.021).rotation.y=s*a
 }
}
tubePart(chest,[[.2,.7,.028],[.24,.59,.071],[.234,.432,.188],[.183,.27,.231],[.133,.241,.212]],.016)
tubePart(chest,[[-.144,.288,-.155],[-.216,.113,-.168],[-.187,-.022,-.099],[-.186,.066,.04]],.024)
for(let i=0;i<5;i++)hard(chest,i%2?brass:boots,-.072+i*.032,.445,.285,.018,.011,.009)
for(let i=0;i<3;i++)hard(chest,black,0,.236+i*.016,.292,.064,.006,.009)
for(let {leg,arm,hand,s} of joints){
 for(let j=0;j<4;j++){
 band(leg,j%2?0x9a411c:rust,0,-.331-j*.018,0,.082,.021,.094).rotation.z=s*(j%2?-.051:.053)
 band(hand,j%2?0x97411d:rust,s*.029,-.036-j*.024,0,.076,.027,.076).rotation.x=j*.075
 }
 hard(arm,cloth,s*.071,-.155,.061,.079,.091,.028)
 hard(arm,gray,s*.071,-.146,.08,.054,.044,.013)
 hard(arm,red,s*.071,-.152,.09,.049,.016,.012)
}

const shade=mesh(walker,new T.PlaneGeometry(1.31,1.24),new T.MeshBasicMaterial({map:glowTex,color:0x000000,transparent:true,depthWrite:false}))
shade.rotation.x=-pi/2;shade.position.y=.026
let heading=0,tilt=.2,route=[],walking=false,stride=0,foot=0,first=false,walkDist=2.97,joyX=0,joyY=0
contact(walker,0,0,1.355,1.769,.017)
const pos=walker.position
let level=0,destination=null,afterWalk=null,arriveAngle=null
const liftPos=[0,.39],homePos=[-.32,1.48],pilotPos=[bridgeX,bridgeZ-17.31]
function cockpitAt(x,z){return z<-10.03&&abs(x-bridgeX)<2.11}
function allowed(x,z,camera=false,margin=0){
 const pad=(camera?.046:.221)+margin
 if(level)return Math.hypot(x,z)<1.41-pad
 let [i,d,t]=locate(x,z),u=abs(t)
 if(cockpitAt(x,z)){
 let X=abs(x-bridgeX),Z=z-bridgeZ
 if(Z< -18.97+pad||X>1.895-pad)return false
 if(Z>-14.4)return X<1.19-pad
 for(let [a,b] of [[1.219,-15.68],[.959,-17.93]])if(abs(X-a)<.486+pad&&abs(Z-b)<.553+pad)return false
 return true
 }
 if(d<innerWall-.43){
 if(Math.hypot(x,z)<1.149+pad&&!(abs(x)<.47-pad&&z>-.08))return false
 if(Math.hypot(x-hubX,z-hubZ)<.664+pad||x<hubX+.27+pad&&abs(z-hubZ)<1.92+pad)return false
 if(d<4.08-pad)return true
 return ports.includes(i)&&u<.953-pad
 }
 if(d<innerWall+.31)return ports.includes(i)&&u<.897-pad
 if(d<outerWall-.339)return d>=innerWall+.323+pad*.54&&d<outerWall-.296-pad*.56||u<.826-pad
 if(d<outerWall+.49)return u<.869-pad
 if(i===2)return u<1.336-pad&&x<10.73-pad&&z> -10.18
 if(d>cabins[i][3]-.252-pad||u>d*slope-.182-pad)return false
 if([1,6,15].includes(i))return u<.742-pad+max(0,d-9.62)*.111&&d<cabins[i][3]-1.376-pad
 if([3,8,13].includes(i))return u<.927-pad&&d<cabins[i][3]-1.13-(i===8?.91:.712)-pad
 if(i===10)return t>-.699+pad&&t<.75-pad&&d<11.672-pad
 if(i===11)return u<.962-pad&&d<11.112-pad
 if(i===7||i===14)return u<.914-pad&&d<10.648-pad
 if(i===0)return u<1.38-pad&&d<11.88-pad
 return u<(i===9?.851:1.065)-pad&&d<cabins[i][3]-.632-pad
}
function roomAt(x,z){
 if(level)return level===1?'上层观察位':'下层观察位'
 if(cockpitAt(x,z))return '驾驶舱'
 if(Math.hypot(x,z)<1.29)return '中央竖井'
 let [i,d]=locate(x,z)
 if(d<innerWall)return '主休息舱'
 if(d<outerWall)return '环形走廊'
 return i===2?'驾驶舱通道':cabins[i][0]
}
function atPilot(){return level===0&&cockpitAt(pos.x,pos.z)&&pos.z<bridgeZ-15.91}
const allStops=cabins.map((a,i)=>[a[0],i===2?pilotPos:coords(i,i===8?9.55:i===0?10.68:10.03),i===2?0:i*delta])
allStops.push(['主休息舱',homePos,-1.073],['中央竖井',liftPos,0],['上层观察位',liftPos,0],['下层观察位',liftPos,0],['环廊巡游',coords(0,ringR),pi/2])
function stopWalk(){
 route=[];destination=null;afterWalk=null;arriveAngle=null;dirty=true
}
function changeLevel(newLevel){
 level=newLevel
 pos.set(0,.152+level*4.52,.39)
 heading=0;tilt=.154;walker.rotation.y=0
 if(level)first=true
 else first=false
 $('deckFlash').animate([{opacity:.92},{opacity:0}],{duration:510})
 tone(90,442,.39);dirty=true
}
function walkable(a,b,margin=.044){
 let n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.021)
 for(let j=1;j<=n;j++)if(!allowed(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,false,margin))return false
 return true
}
// Shortest path on an 8-connected navigation grid. Remove only line-of-sight-safe bends.
const N=207,spacing=.16,toCell=(x,z)=>Math.round(x/spacing+98)+N*Math.round(z/spacing+109)
const fromCell=i=>[(i%N-98)*spacing,(Math.floor(i/N)-109)*spacing]
let grid
function navigate(from,to){
 if(walkable(from,to))return [to]
 if(!grid)grid=Uint8Array.from({length:N*N},(_,i)=>allowed(...fromCell(i),false,.072)?1:0)
 function nearest(p){
 let base=toCell(...p),best=null,minDist=1e3
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
 let index=base+j+k*N
 if(!grid[index])continue
 let q=fromCell(index),d=Math.hypot(q[0]-p[0],q[1]-p[1])
 if(d<minDist&&walkable(p,q,0)){minDist=d;best=index}
 }
 return best
 }
 let start=nearest(from),end=nearest(to)
 if(start==null||end==null)return []
 const prev=new Int32Array(N*N).fill(-1),queue=[start]
 prev[start]=start
 for(let j=0;j<queue.length&&prev[end]<0;j++){
 let u=queue[j]
 for(let k of [-1,1,N,-N,N-1,N+1,1-N,-1-N]){
 let v=u+k
 if(!grid[v]||prev[v]>=0)continue
 if(abs(k)!==1&&abs(k)!==N){
 let h=k===N-1||k===-N-1?-1:1
 if(!grid[u+h]||!grid[v-h])continue
 }
 if(!walkable(fromCell(u),fromCell(v)))continue
 prev[v]=u;queue.push(v)
 }}
 if(prev[end]<0)return []
 let reverse=[to]
 for(let q=end;q!==start;q=prev[q])reverse.push(fromCell(q))
 reverse.push(fromCell(start))
 let path=[],at=from
 while(reverse.length){
 let n=reverse.findIndex(q=>walkable(at,q))
 if(n<0)n=reverse.findIndex(q=>walkable(at,q,0))
 if(n<0)return []
 at=reverse[n];path.push(at);reverse.length=n
 }
 return path
}
function chooseStop(index){
 stopLens();stopWalk()
 if(level)changeLevel(0)
 let [name,to,facing]=allStops[index]
 const next=navigate([pos.x,pos.z],to)
 if(!next.length){$('place').textContent='请移动一步后重试';return}
 if(index===20)for(let i=1;i<=64;i++)next.push(coords(i/4,ringR))
 if(index===18||index===19)afterWalk=()=>changeLevel(index===18?1:-1)
 destination=index;arriveAngle=facing;route=next;tilt=.166;dirty=true
}
function endWalk(){
 if(arriveAngle!==null){heading=arriveAngle;walker.rotation.y=-heading}
 const done=afterWalk;stopWalk();if(done)done()
}
function guide(back=false){
 unlock()
 if(route.length){stopWalk();return}
 if(level){changeLevel(0);return}
 if(!back&&atPilot()){cockpit=true;setMode('fly');return}
 chooseStop(back?16:2)
}
function showDeck(){
 if(mode!=='hold')return
 stopLens();stopWalk()
 const g=$('deckChart'),context=g.getContext('2d')
 const draw=(x,z)=>[360+x*21,421+z*21]
 context.clearRect(0,0,720,720)
 context.strokeStyle='#57779740';context.lineWidth=1
 for(let k=-16;k<=16;k++){
 context.beginPath();context.moveTo(360+21*k,0);context.lineTo(360+21*k,720);context.stroke()
 context.beginPath();context.moveTo(0,421+21*k);context.lineTo(720,421+21*k);context.stroke()
 }
 const poly=(pts,fill,line)=>{
 context.beginPath();pts.forEach((q,i)=>i?context.lineTo(...draw(...q)):context.moveTo(...draw(...q)))
 context.closePath();context.fillStyle=fill;context.fill();context.strokeStyle=line;context.lineWidth=2;context.stroke()
 }
 const circle=(x,z,r,fill,border)=>{
 context.beginPath();context.arc(...draw(x,z),r*21,0,tau);context.fillStyle=fill;context.fill();context.strokeStyle=border;context.stroke()
 }
 const marked=roomAt(pos.x,pos.z)
 circle(0,0,8.31,'#203a48','#79bbd8')
 circle(0,0,5.62,'#112536','#6796a9')
 g.points=[]
 for(let [i,[name,code,c,d]] of cabins.entries()){
 let col='#'+c.toString(16).padStart(6,'0')
 poly([coords(i,8.2,-1.57),coords(i,8.2,1.57),coords(i,d,d*slope-.05),coords(i,d,.05-d*slope)],marked===name?'#886335':col+'23',col)
 if(i===2)poly([[7.27,-10.2],[7.27,-15.7],[8.49,-17.87],[10.58,-17.87],[11.62,-15.7],[11.62,-10.2]],'#274456',col)
 const xy=i===2?[9.45,-14.6]:coords(i,10.29),pt=draw(...xy)
 g.points.push(pt)
 context.fillStyle=col;context.font='bold 25px monospace';context.textAlign='center';context.fillText(String(i+1).padStart(2,'0'),pt[0],pt[1]+9)
 }
 for(let i of ports){
 context.lineWidth=16;context.strokeStyle='#284456';context.beginPath();context.moveTo(...draw(...coords(i,4.5)));context.lineTo(...draw(...coords(i,6.56)));context.stroke()
 }
 context.lineWidth=2
 circle(0,0,1.17,'#283443','#96ccdf')
 context.font='23px sans-serif';context.fillStyle='#dfecff';context.fillText('主休息舱',360,493)
 context.fillStyle='#8ad7eb';context.font='18px monospace';context.fillText('▲   BOW   /   舰首',360,37)
 const [u,v]=draw(pos.x,pos.z)
 context.save();context.translate(u,v);context.rotate(heading);context.fillStyle='#ffca65';context.shadowBlur=13;context.shadowColor='#ffaa33'
 context.beginPath();context.moveTo(0,-19);context.lineTo(12,12);context.lineTo(0,7);context.lineTo(-12,12);context.fill();context.restore()
 $('here').textContent=marked
 $('places').replaceChildren()
 allStops.forEach(([name],i)=>{
 let b=document.createElement('button');b.innerHTML='<small>'+(i<16?String(i+1).padStart(2,'0'):['H','↕','↑','↓','⟳'][i-16])+'</small>'+name
 if(name===marked)b.className='here'
 b.onclick=()=>{unlock();$('deckMap').close();chooseStop(i)}
 $('places').append(b)
 })
 if(!$('deckMap').open)$('deckMap').showModal()
}
$('deckOpen').onclick=showDeck
$('deckClose').onclick=()=>$('deckMap').close()
$('deckChart').onclick=e=>{
 let b=e.target.getBoundingClientRect(),x=(e.clientX-b.left)*720/b.width,y=(e.clientY-b.top)*720/b.height
 let k=e.target.points.findIndex(([u,v])=>Math.hypot(u-x,v-y)<44)
 if(k<0&&Math.hypot(x-360,y-421)<109)k=16
 if(k>=0){$('deckMap').close();chooseStop(k)}
}

function placeCrew(){
 level=0;stopWalk()
 pos.set(-.32,.128,1.48);heading=-1.073;tilt=.216;route=[];stride=0;first=false;walkDist=3.14
 walker.rotation.y=-heading;walkPose(0);joyX=joyY=0
}
function walkPose(blend){
 for(let {leg,shin,arm,hand,s} of joints){
 let v=sin(stride)*s*blend,k=max(0,cos(stride)*s)*blend
 leg.rotation.x=v*.487+k*.31;shin.rotation.x=-.755*k
 arm.rotation.x=-.41*v;arm.rotation.z=s*.093;hand.rotation.x=.225+.137*k
 }
 suit.position.y=.031*abs(sin(stride))*blend
 chest.rotation.y=sin(stride)*.098*blend
}
const wrap=a=>Math.atan2(sin(a),cos(a))
function travel(dt){
 let f=(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)+joyY
 let s=(keys.KeyD||0)-(keys.KeyA||0)+joyX
 let turn=(keys.ArrowRight||keys.KeyE||0)-(keys.ArrowLeft||keys.KeyQ||0)
 if(f||s||turn){stopWalk()}
 heading+=turn*dt*1.89
 let a=heading+Math.atan2(s,f),step=min(1,Math.hypot(f,s))*dt*(keys.ShiftLeft?3.8:2.31)
 if(route.length){
 let [x,z]=route[0],d=Math.hypot(x-pos.x,z-pos.z)
 a=Math.atan2(x-pos.x,pos.z-z);step=min(dt*2.41,d)
 heading+=wrap(a-heading)*min(1,dt*5.5);dirty=true
 if(d<=step+.00001)route.shift()
 }
 let old=pos.clone()
 if(step){
 let n=Math.ceil(step/.016)
 for(let i=0;i<n;i++){
 let x=pos.x+sin(a)*step/n,z=pos.z-cos(a)*step/n
 if(allowed(x,z)){pos.x=x;pos.z=z;continue}
 if(allowed(x,pos.z))pos.x=x
 if(allowed(pos.x,z))pos.z=z
 }
 walker.rotation.y+=wrap(-a-walker.rotation.y)*min(1,dt*15)
 }
 let moved=pos.distanceTo(old)
 if(route.length&&moved<.00001&&step>.01)stopWalk()
 if(walking||moved||step){
 stride+=moved*4.57;walkPose(min(1,moved/max(.0001,dt*1.68)));dirty=true
 if(Math.floor(stride/pi)!==foot){foot=Math.floor(stride/pi);tone(129,50,.097,.028,'triangle')}
 }
 walking=moved>.0001
 if(!route.length&&destination!==null)endWalk()
}
function followCrew(){
 if(closeup){closeCamera();return}
 let d=0,dx=-sin(heading),dz=cos(heading)
 for(let i=.05;i<=walkDist;i+=.05){
 let x=pos.x+dx*i,z=pos.z+dz*i
 if(!allowed(x,z,true))break
 d=i
 }
 walker.visible=!first&&d>1.44
 if(walker.visible){
 cam.position.set(pos.x+dx*d,level*4.52+min(2.37,1.368+d*Math.tan(tilt)),pos.z+dz*d)
 cam.rotation.set(-tilt,-heading,0,'YXZ')
 }else{
 cam.position.set(pos.x,1.739+level*4.52,pos.z);cam.rotation.set(.18-tilt,-heading,0,'YXZ')
 }
 const here=roomAt(pos.x,pos.z)
 $('place').textContent=here
 let text=level?(level>0?'UPPER':'LOWER')+'　/　OBS':here==='环形走廊'?'RING　/　'+String(locate(pos.x,pos.z)[0]+1).padStart(2,'0'):'DECK　/　01'
 if(route.length){
 let x=pos.x,z=pos.z,left=0
 for(let [u,v] of route){left+=Math.hypot(x-u,z-v);x=u;z=v}
 text='▸ '+allStops[destination][0]+'　'+Math.ceil(left)+' m'
 }
 $('routeInfo').textContent=text
 $('go').textContent=route.length?'停止行走':level?'返回主甲板':atPilot()?'入座驾驶  F':'前往驾驶舱'
 $('back').hidden=level!==0||roomAt(pos.x,pos.z)==='主休息舱'||route.length>0
 $('pov').textContent=first?'第三人称':'第一人称'
}
// Render in linear light. The depth buffer is sampled in opposing pairs so flat,
// sloped surfaces do not pick up a false ambient shadow.
const hdr=r.extensions.has('EXT_color_buffer_float')&&r.extensions.has('OES_texture_float_linear')
const target=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1),samples:4})

const screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const screenG=new T.PlaneGeometry(2,2)
function pass(fragmentShader,uniforms){
 return new T.Mesh(screenG,new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader}))
}
const finalPass=pass(`
uniform sampler2D frame,zbuf;uniform vec2 px;uniform float isPlate,isRoom,viewScale;
varying vec2 v;
float depth(vec2 uv){float d=texture2D(zbuf,uv).r;return mix(.08/(1.-d*.99995),1./(1.-d*.999285714),isPlate);}
float sampleAO(vec2 t,float z,float span){
 float delta=z-depth(t);return clamp(delta/span,-.75,1.)*smoothstep(0.,1.,1.-abs(delta)/(span*6.));}
void main(){
 float z=depth(v);float ao=0.;
 vec3 col=texture2D(frame,v).rgb;
 if(z<mix(120.,300.,isPlate)){
 float radius=clamp(viewScale/z,5.,38.);
 vec2 axis=vec2(.73,.68);
 for(int i=0;i<9;i++){
 float s=(float(i)+1.)/9.;float r=1.+radius*s*s;
 vec2 t=axis*px*r;
 float span=z*px.y*r*mix(.57,.32,isPlate);
 float a=sampleAO(v+t,z,span)+sampleAO(v-t,z,span);
 ao+=clamp(a-.065,0.,1.);
 axis=mat2(-.737,.676,-.676,-.737)*axis;
 }
 col*=1.-min(.69,ao*mix(.105,.145,isPlate));
 vec3 crossSum=texture2D(frame,v+vec2(px.x,0.)).rgb+texture2D(frame,v-vec2(px.x,0.)).rgb+
 texture2D(frame,v+vec2(0.,px.y)).rgb+texture2D(frame,v-vec2(0.,px.y)).rgb;
 col+=clamp(col-crossSum*.25,vec3(-.024),vec3(.025))*.42;
 }
 col=max(vec3(0.),col)*(1.+isRoom*.23);
 col*=mix(vec3(1.025,1.0,.973),vec3(.98,1.,1.02),isPlate);
 col*=1.-(1.-isPlate)*.43*dot(v-.5,v-.5);
 col=col*(1.33+.18*col)/(1.+.76*col);
 col=pow(col,vec3(1.052,1.042,1.019));
 col+=vec3(.0012,.0021,.0032);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`,{frame:{value:target.texture},zbuf:{value:target.depthTexture},px:{value:new T.Vector2()},isRoom:{value:0},isPlate:{value:0},viewScale:{value:120}})
function composite(){
 const w=canvas.width,h=canvas.height
 finalPass.material.uniforms.px.value.set(1/w,1/h)
 finalPass.material.uniforms.isPlate.value=inSection()?1:0
 finalPass.material.uniforms.viewScale.value=h*(inSection()?1.58:mode==='hold'?.065:.58)
 finalPass.material.uniforms.isRoom.value=mode==='hold'?1:0

 r.setRenderTarget(null);r.render(finalPass,screenCam)
}

const study=new T.Scene(),cutRoot=group(study)
cutRoot.name='YT-1300 · open deck'
cutRoot.scale.setScalar(metre)
const savedSeed=seed
buildSection({T,study,cutRoot,cutParts,banquette,walker,tex,mesh,group,local,plate,box,disc,line,piping,add,ring,bake,crate,panel,cushion,rand,insert:(list)=>parts.push(...list)})
// Preserve high frequency detail at rest and in motion. Roughness and finish are
// sampled on the object itself. No screen-space noise or temporal frame blending.
function finishMetal(mat){
 if(!mat.isMeshStandardMaterial||mat.userData.weathered)return

 mat.userData.weathered=true
 mat.onBeforeCompile=shader=>{
  shader.uniforms.patina={value:tex.patina}
  shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec4 objectPoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     objectPoint=instanceMatrix*objectPoint;
    #endif
    localPoint=objectPoint.xyz;
    #include <project_vertex>`)
  shader.fragmentShader='varying vec3 localPoint;uniform sampler2D patina;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   vec2 loc=vec2(localPoint.x+localPoint.y*.42,localPoint.z+localPoint.y*.79);
   vec3 stain=texture2D(patina,loc*.246).rgb;
   vec3 wear=texture2D(patina,vec2(loc.y-.71*loc.x,loc.x+.71*loc.y)*.826).rgb;
   float soil=smoothstep(.51,.94,stain.r+.23*(wear.r-.5));
   float oil=smoothstep(.45,.96,stain.g);
   float scuff=max(wear.b*.65,stain.b);
   diffuseColor.rgb*=vec3(1.08)-soil*vec3(.39,.416,.438)-oil*.173;
   diffuseColor.rgb+=scuff*vec3(.112,.104,.092);
   roughnessFactor=clamp(roughnessFactor-.157+.21*(wear.g-.4)+.15*soil-.174*oil,.215,.831);
  `).replace('#include <opaque_fragment>',`
   // Two long white studio sources catch the turned edges and exposed metal.
   vec3 R=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float side=pow(abs(R.x),14.)+pow(abs(R.z),18.);
   float rail=pow(max(0.,dot(R,normalize(vec3(-.61,.53,.75)))),34.);
   float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
   outgoingLight+=vec3(.96,.98,1.)*(.025+.21*fres+.32*metalnessFactor)*
    (.7*side+1.25*rail)*pow(1.-roughnessFactor,1.5);
   #include <opaque_fragment>
  `)
 }
 mat.customProgramCacheKey=()=>'hull-patina-01'
}
for(let group of [ship,cutRoot,hold])group.traverse(o=>{
 if(o.isMesh&&[tex.armor,tex.metal,tex.alloy,tex.grating].includes(o.material.map))finishMetal(o.material)
})

seed=savedSeed
cutParts.length=banquette.length=0
let section=location.hash!=='#hull',detail=0
const plates=[
 ['全船剖视',-.56,-.96,-3.392,75.9,.959,.609],
 ['乘员休息区',.15,-.1,-4.48,18,.79,.843],
 ['右舷驾驶舱',10.78,0,-10.91,20.8,.87,.815],
 ['动力与冷却',.48,.45,7.6,29,.68,.774],
 ['船员住舱',-7.83,-.09,3.89,17.9,1.6,.818],
 ['主环廊',6.74,.1,-.03,20.7,.521,.89],
 ['前部货舱',3.93,-.18,-8.31,20.3,.29,.927]
]
const inSection=()=>mode==='model'&&section
let panX=0,panY=0
function toggleSection(){
 section=!section;inspect(0)
}
$('section').onclick=toggleSection

// Technical-plate leaders are projected from the actual component locations.
// Hide them on orbit to leave the silhouette clear for free inspection.
const leaderSpecs=[
 [4,[-8.93,.03,3.778],.119,.252],
 [3,[-.137,1.62,7.417],.265,.93],
 [1,[1.739,.064,-4.334],.495,.129],
 [6,[5.227,.56,-8.638],.636,.105],
 [2,[11.025,.03,-12.894],.89,.741],
 [5,[5.624,-.282,1.591],.743,.802]
]
let leadersOn=true
const leaders=leaderSpecs.map(([id,at,u,v])=>{
 const el=document.createElement('button')
 el.innerHTML='<b>0'+id+'</b>'+plates[id][0]
 el.onclick=()=>inspect(id)
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle')
 dot.setAttribute('r','3.5')
 $('leaderLines').append(path,dot)
 $('captions').append(el)
 return {el,path,dot,p:new V(...at).multiplyScalar(metre),u,v}
})
function updateLeaders(){
 const overview=inSection()&&!detail
 const base=overview&&zoom===1&&az===plates[0][5]&&alt===plates[0][6]&&!panX&&!panY
 $('captionToggle').textContent=overview&&!base?'复位全景':leadersOn?'隐藏标注':'显示标注'
 $('captions').hidden=!(base&&leadersOn&&width>=990&&height>=655)
 if($('captions').hidden)return
 const w=min(width,height*1.54),h=w/1.54
 cam.updateMatrixWorld()
 for(let {el,path,dot,p,u,v} of leaders){
  const q=p.clone().project(cam),ex=(q.x+1)*width*.5,ey=(1-q.y)*height*.5
  const x=(u-.5)*w+width*.5,y=(v-.5)*h+height*.5
  el.style.left=x+'px';el.style.top=y+'px'
  let sign=Math.sign(ey-y),start=y+sign*16,bend=x+(ex-x)*.37
  path.setAttribute('d','M'+x+' '+start+' L'+bend+' '+start+' L'+ex+' '+ey)
  dot.setAttribute('cx',ex);dot.setAttribute('cy',ey)
 }
}
$('captionToggle').onclick=()=>{
 if(zoom!==1||az!==plates[0][5]||alt!==plates[0][6]||panX||panY)inspect(0)
 else{leadersOn=!leadersOn;updateLeaders()}
}
$('overview').onclick=()=>inspect(0)
$('visit').onclick=()=>{
 const id=[16,16,2,8,10,20,1][detail]
 setMode('hold')
 if(id!==16)chooseStop(id)
}

const views=[
 ['整船',0,-.85,-3.2,53,2.44,.544],
 ['前部货叉',3.6,1,-14.8,16,2.46,.71],
 ['驾驶舱外壳',10.88,.15,-11.1,12.4,2.41,.31],
 ['装甲与雷达',-6.45,3.31,-4.8,13,2.97,.64],
 ['散热阵列',0,1.52,7.52,17.5,.32,.89],
 ['离子引擎',0,0,7.2,34,-.41,.23],
 ['起落架',0,-2.21,-1.73,41,2.55,-.548]
]
function inspect(n){
 document.body.classList.toggle("detail",n>0)
 detail=n;zoom=1;panX=panY=0;gear.visible=!section&&n===6;keySun.shadow.needsUpdate=!playing
 document.body.classList.toggle('section',inSection())
 $('section').textContent=section?'完整外壳':'剖视全船'
 const view=(inSection()?plates:views)[n];az=view[5];alt=view[6]
 $('lensName').textContent=view[0]
 $('visit').textContent=n===5?'环廊巡游 ↗':'步行前往 ↗'
 $('room').hidden=inSection()&&n>0
 $('lens').hidden=mode==='fly'
 dirty=true
}
let closeup=0
function interiorLens(){
 closeup=(closeup+1)%4
 stopWalk();zoom=1
 $('closeName').textContent=['角色跟随','全息棋桌','环形走廊','驾驶舱'][closeup]
 az=0;alt=0
 document.body.classList.toggle('macro',!!closeup)
}
function stopLens(){
 if(closeup){closeup=3;interiorLens()}
}
function closeCamera(){
 walker.visible=false
 let [x,y,z,tx,ty,tz]=[[0,0,0,0,0,0],[-.35,1.69,1.356,hubX,1.234,hubZ],[.05,1.61,-6.84,3.8,1.57,-6.14],[bridgeX,1.778,-16.67+bridgeZ,bridgeX,1.65,-20.8+bridgeZ]][closeup]
 cam.position.set(x,y,z);cam.lookAt(tx,ty,tz)
 cam.rotation.reorder('YXZ');cam.rotation.y+=az;cam.rotation.x=clamp(cam.rotation.x-alt,-1.54,1.54)
 cam.fov=clamp((width<height?72:52)*zoom,21,95);cam.updateProjectionMatrix()
}
$('lens').onclick=()=>mode==='hold'?interiorLens():inspect((detail+1)%views.length)
$('clean').onclick=()=>document.body.classList.toggle('clean')
$('showUI').onclick=()=>document.body.classList.remove('clean')

function resize(){
 width=innerWidth;height=innerHeight
 r.setPixelRatio(min(devicePixelRatio,2));r.setSize(width,height,false)
 target.setSize(canvas.width,canvas.height);ui.width=width;ui.height=height
 for(let c of [cam,inside,eye]){c.aspect=width/height;c.updateProjectionMatrix()}
 dirty=true
}
function axes(){
 rotation.setFromEuler(new T.Euler(pitch,-yaw,0,'YXZ'))
 forward.set(0,0,-1).applyQuaternion(rotation);right.set(1,0,0).applyQuaternion(rotation);up.set(0,1,0).applyQuaternion(rotation)
}
function spawn(){
 for(let i=0;i<min(wave+3,9);i++){
 let o=drone.clone();scene.add(o)
 o.position.copy(player).addScaledVector(forward,180+rand()*170).addScaledVector(right,i?sin(i*2.4)*(62+rand()*102):0).addScaledVector(up,i?cos(i*2.4)*82:0)
 foes.push({o,life:2,wait:3+rand()*6,phase:i})
 }}
function clearAll(){
 for(let a of [foes,shots,effects]){for(let e of a)e.o.removeFromParent();a.length=0}
}
function setMode(m){
 mode=m;document.body.dataset.mode=m;dirty=true;playing=m==='fly';paused=false
 level=0;stopWalk();$('overlay').hidden=true;pen.clearRect(0,0,width,height)
 clearAll();ship.position.set(0,0,0);ship.rotation.set(0,0,0);player.set(0,0,0)
 az=2.55;alt=.55;zoom=1;stick=[0,0];firing=false;keys={}
 stopLens();inspect(0)
 document.body.classList.remove('clean')
 if(m==='hold')placeCrew()
 for(let [i,o] of rocks.entries()){o.position.copy(initialRocks[i]);o.visible=playing||i%3===0}
 if(playing){
 yaw=pitch=roll=clock=kills=fireTime=flash=0;speed=23;hp=100;wave=1;boost=1;axes();spawn();tone(65,310,.94)
 $('view').textContent=cockpit?'追尾视角':'驾驶舱';$('pause').textContent='Ⅱ'
 }
}
function pause(end=false){
 document.body.classList.remove('clean')
 if(!playing)return
 paused=!paused
 $('overlay').hidden=!paused
 $('result').textContent=end?'护盾耗尽':'飞行暂停'
 $('report').textContent='第 '+wave+' 波　 /　 击破 '+kills+' 架'
 $('resume').textContent=end?'重新出发':'继续飞行'
 $('pause').textContent=paused?'▷':'Ⅱ'
 firing=false;stick=[0,0];keys={};dirty=true
}
function projectile(origin,dir,bad){
 let o=mesh(scene,laser,bad?hostile:beam)
 o.position.copy(origin);o.quaternion.setFromUnitVectors(unit,dir)
 flare(o,0,0,0,bad?0xff381a:0x16dfff,5)
 shots.push({o,bad,v:dir.clone().multiplyScalar(bad?96:390+speed),life:bad?6:1.9})
}
function burst(p,count){
 for(let i=0;i<count;i++){
 let o=mesh(scene,sparkG,hot);o.position.copy(p);o.scale.setScalar(.3+rand()*1.19)
 effects.push({o,v:new V(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(49),life:.17+rand()*.57})
 }
 let o=flare(scene,...p.toArray(),0xff7a1a,count*1.66)
 effects.push({o,v:new V(),life:.32})
}
function damage(n){
 if(flash>.14)return
 hp=max(0,hp-n);flash=.45;tone(141,25,.39,.13,'triangle')
 if(!hp)pause(true)
}
function tick(dt){
 clock+=dt
 let h=clamp((keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0)+stick[0],-1,1)
 let v=clamp((keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)+stick[1],-1,1)
 yaw+=h*dt*1.37;pitch=clamp(pitch+v*dt*1.14,-1.51,1.51)
 roll+=(-h*.58-roll)*min(1,dt*5)
 let held=keys.ShiftLeft||keys.ShiftRight||keys.boost
 let fast=held&&boost>.01
 boost=clamp(boost+dt*(fast?-.37:held?0:.17),0,1)
 speed+=((fast?108:keys.KeyX?6:32)-speed)*dt*3.25
 axes();player.addScaledVector(forward,speed*dt);ship.position.copy(player);ship.quaternion.copy(rotation);ship.rotateZ(roll)
 flash=max(0,flash-dt);fireTime-=dt
 if((keys.Space||firing)&&fireTime<=0){
 let best=.989,target=null
 for(let f of foes){
 let d=f.o.position.clone().sub(player).normalize().dot(forward)
 if(d>best){target=f.o.position;best=d}
 }
 const aim=target||player.clone().addScaledVector(forward,250)
 for(let s of [-1,1]){
 let start=new V(s*4,1,-15).applyQuaternion(ship.quaternion).add(player)
 projectile(start,aim.clone().sub(start).normalize(),false)
 }
 tone(980,80,.18,.06,'triangle');fireTime=.159
 }
 for(let f of foes){
 let to=player.clone().sub(f.o.position),d=to.length()
 if(d>510){f.o.position.copy(player).addScaledVector(forward,307).addScaledVector(right,(rand()-.5)*240);continue}
 f.o.lookAt(player);f.o.rotateZ(clock*1.35+f.phase)
 f.o.position.addScaledVector(to.normalize(),dt*(d>137?9:-44)).addScaledVector(right,dt*6*sin(clock+f.phase))
 f.wait-=dt
 if(f.wait<0&&d<310){projectile(f.o.position,to,true);f.wait=max(2.5,6-wave*.35)+rand()*3}
 }
 for(let a of [shots,effects])for(let i=a.length-1;i>=0;i--){
 let e=a[i],start=e.o.position.clone();e.o.position.addScaledVector(e.v,dt);e.life-=dt
 if(a===effects)e.o.scale.multiplyScalar(Math.exp(-dt*3.1))
 else{
 const seg=new T.Line3(start,e.o.position)
 if(e.bad){if(seg.closestPointToPoint(player,true,new V()).distanceTo(player)<11){damage(12);e.life=0}}
 else for(let j=foes.length-1;j>=0;j--){
 let f=foes[j]
 if(seg.closestPointToPoint(f.o.position,true,new V()).distanceTo(f.o.position)<7){
 e.life=0;f.life--
 if(!f.life){burst(f.o.position,31);f.o.removeFromParent();foes.splice(j,1);kills++;tone(119,22,.6,.17,'sawtooth')}
 else burst(f.o.position,6)
 break
 }}
 }
 if(e.life<=0){e.o.removeFromParent();a.splice(i,1)}
 }
 if(!foes.length){wave++;hp=min(100,hp+18);spawn()}
 for(let rock of rocks){
 let dist=rock.position.distanceTo(player)
 if(dist<rock.scale.z+7){damage(9);burst(rock.position,14);dist=999}
 if(dist>485)rock.position.copy(player).addScaledVector(forward,317).addScaledVector(right,(rand()-.5)*588).addScaledVector(up,(rand()-.5)*325)
 }
}
function hud(){
 let c=pen,w=width,h=height
 c.clearRect(0,0,w,h)
 if(flash){c.strokeStyle='rgba(255,72,42,'+flash+')';c.lineWidth=38;c.strokeRect(0,0,w,h)}
 function project(p){
 let u=p.clone().project(cam)
 return [(1+u.x)*w/2,(1-u.y)*h/2,u.z>1]
 }
 let [cx,cy]=project(player.clone().addScaledVector(forward,250))
 c.lineWidth=1.5;c.strokeStyle='#affcff';c.fillStyle='#c9ffff'
 c.beginPath();c.arc(cx,cy,15,0,tau);c.stroke();c.fillRect(cx-2,cy-2,4,4)
 for(let i=0;i<4;i++){let a=i*pi/2;c.beginPath();c.moveTo(cx+cos(a)*10,cy+sin(a)*10);c.lineTo(cx+cos(a)*24,cy+sin(a)*24);c.stroke()}
 for(let f of foes){
 let p=f.o.position,d=p.distanceTo(player),[x,y,behind]=project(p),side=clamp(2400/d,13,52)
 c.strokeStyle='#ff8563';c.fillStyle='#ffb096';c.textAlign='center';c.font='12px monospace'
 if(behind||abs(x-w/2)>w*.47||abs(y-h/2)>h*.425){
 let a=Math.atan2((y-h/2)*(behind?-1:1),(x-w/2)*(behind?-1:1))
 c.save();c.translate(w/2+w*.41*cos(a),h/2+h*.352*sin(a));c.rotate(a);c.beginPath();c.moveTo(7,0);c.lineTo(-6,-5);c.lineTo(-6,5);c.fill();c.restore()
 }else{
 if(p.clone().sub(player).normalize().dot(forward)>.989)c.fillStyle=c.strokeStyle='#ffda78'
 for(let i of [-1,1])for(let j of [-1,1]){
 c.beginPath();c.moveTo(x+i*side*.45,y+j*side);c.lineTo(x+i*side,y+j*side);c.lineTo(x+i*side,y+j*side*.45);c.stroke()}
 c.fillText(Math.round(d)+' m',x,y+side+15)
 }}
 $('health').style.width=hp+'%';$('energy').style.width=boost*100+'%';$('speed').textContent=Math.round(speed)
 $('score').textContent='第 '+wave+' 波　 /　 击破 '+kills
}
function render(){
 let aspect=width/height
 cam.near=inSection()?1:.08;cam.far=inSection()?1400:1600
 cam.fov=playing?64:mode==='hold'?(aspect<.9?85:71):39
 cam.updateProjectionMatrix()
 keySun.shadow.intensity=playing?0:.83
 ship.visible=mode==='model'||playing&&!cockpit
 if(playing){
 if(cockpit){cam.position.copy(player);cam.quaternion.copy(ship.quaternion)}
 else{cam.position.copy(player).addScaledVector(forward,-max(36,28/aspect)).addScaledVector(up,max(15,11/aspect));cam.quaternion.copy(rotation);cam.rotateX(-.108)}
 }else if(mode==='model'){
 let [,x,y,z,range]=(section?plates:views)[detail],d=zoom*max(range,range/aspect)
 if(section){
 cam.fov=14.35;cam.updateProjectionMatrix()
 d=1.32*zoom*max(range,range*1.54/aspect)
 x+=panX*cos(az)-panY*sin(az)*sin(alt)
 y+=panY*cos(alt)
 z-=panX*sin(az)+panY*cos(az)*sin(alt)
 }
 cam.position.set(x+sin(az)*cos(alt)*d,y+sin(alt)*d,z+cos(az)*cos(alt)*d)
 cam.lookAt(x,y,z)
 }else{
 followCrew()
 }
 r.setRenderTarget(target)
 eye.copy(cam);eye.position.set(0,0,0)
 r.clear()
 if(inSection()){
 r.render(study,cam)
 updateLeaders()
 }else if(mode==='hold'){
 const bubble=closeup?0:level
 for(let g of hold.children)if(!g.isLight&&g!==walker)g.visible=!bubble
 bubbles[0].visible=bubble===1;bubbles[1].visible=bubble===-1
 if(!bubble){
 const [idx,dist]=locate(cam.position.x,cam.position.z)
 cabinGroups.forEach((g,i)=>{g.visible=dist<5.8||abs(idx-i)<=4||abs(idx-i)>=12})
 bridge.visible=cam.position.x>1&&cam.position.z< -.3
 }
 deckLight(cam.position.x,cam.position.z)
 r.render(sky,eye);r.clearDepth();r.render(hold,cam)}
 else{
 r.render(sky,eye);r.clearDepth();r.render(scene,cam)
 if(playing&&cockpit){
 telemetry(clock,speed,hp)
 r.clearDepth();inside.fov=74;inside.updateProjectionMatrix();r.render(cabin,inside)
 }
 }
 composite()
 if(playing)hud()
 dirty=false
}
function toggleView(){cockpit=!cockpit;$('view').textContent=cockpit?'追尾视角':'驾驶舱';dirty=true}
function leave(){setMode('model')}
$('home').onclick=leave;$('exit').onclick=leave;$('view').onclick=toggleView
$('fly').onclick=()=>{unlock();cockpit=false;setMode('fly')}
$('room').onclick=()=>setMode('hold')
$('pause').onclick=()=>{if(hp)pause()};$('resume').onclick=()=>hp?pause():setMode('fly')
$('sound').onclick=()=>{unlock();sound=!sound;$('sound').classList.toggle('off',!sound);tone(460,640,.12)}
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('full').hidden=true
$('help').onclick=()=>{if(playing&&!paused)pause();$('manual').showModal()}
$('close').onclick=()=>$('manual').close()
$('reset').onclick=()=>setMode(mode)
onkeydown=e=>{
 if($('deckMap').open&&e.code==='KeyM'&&!e.repeat){$('deckMap').close();return}
 if($('manual').open||$('deckMap').open)return
 if(e.code==='KeyM'&&mode==='hold'&&!e.repeat){showDeck();return}
 if(mode==='model'&&!e.repeat){
 if(e.code==='KeyV'){toggleSection();return}
 if(e.code==='Escape'||e.code==='Digit0'){inspect(0);return}
 if(/^Digit[1-6]$/.test(e.code)){inspect(Number(e.code.slice(-1)));return}
 }
 if(e.code==='KeyH'&&!e.repeat){$('clean').click();return}
 if(mode==='hold'&&closeup){
 if(e.code==='Escape'||e.code==='KeyC'){stopLens();return}
 if(!e.repeat&&e.code==='KeyF')stopLens()
 }
 if(mode==='hold'&&!e.repeat){
 if(e.code==='KeyC')$('pov').click()
 if(e.code==='KeyF')guide()
 }
 if(e.code==='Space')e.preventDefault()
 if(!e.repeat){
 if(playing){
 if(e.code==='KeyC')toggleView()
 if((e.code==='Escape'||e.code==='KeyP')&&hp)pause()
 }else if(e.code==='Enter')$('fly').click()
 else if(e.code==='Escape')leave()
 }
 keys[e.code]=1
}
onkeyup=e=>keys[e.code]=0
onblur=()=>{joyX=joyY=0;stopWalk();keys={};stick=[0,0];firing=false;if(playing&&!paused)pause()}
let pointers=new Map()
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY})
 if(playing&&e.pointerType==='mouse')firing=true
}
canvas.onpointermove=e=>{
 let p=pointers.get(e.pointerId);if(!p)return
 let dx=e.clientX-p.x,dy=e.clientY-p.y
 if(inSection()&&(e.buttons===2||e.shiftKey)){
 const k=zoom*plates[detail][4]*.333/min(height,width/1.54)
 panX=clamp(panX-dx*k,-24,24);panY=clamp(panY+dy*k,-18,18)
 p.x=e.clientX;p.y=e.clientY;dirty=true;return
 }
 if(playing){
 stick=[clamp((e.clientX-p.sx)/67,-1,1),clamp((p.sy-e.clientY)/67,-1,1)]
 }else if(mode==='hold'&&!closeup){
 heading-=dx*.005;tilt=clamp(tilt-dy*.004,-.42,.64);stopWalk()
 }else if(pointers.size===2){
 if(inSection()){const k=zoom*plates[detail][4]*.165/min(height,width/1.54);panX=clamp(panX-dx*k,-24,24);panY=clamp(panY+dy*k,-18,18)}
 let q=[...pointers.values()].find(v=>v!==p),d=Math.hypot(q.x-p.x,q.y-p.y)
 zoom=clamp(zoom*d/max(1,Math.hypot(q.x-e.clientX,q.y-e.clientY)),inSection()?.14:.33,1.85)
 }else{
 az-=dx*.007;alt=clamp(alt+dy*.006,inSection()?.082:-1.43,inSection()?1.565:1.43)
 }
 p.x=e.clientX;p.y=e.clientY;dirty=true
}
canvas.onlostpointercapture=e=>{pointers.delete(e.pointerId);stick=[0,0];firing=false}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.ondblclick=()=>{if(mode==='model')inspect(0)}
canvas.onwheel=e=>{if(mode==='hold'&&!closeup){walkDist=clamp(walkDist+e.deltaY*.004,1.57,3.94);dirty=true;return}zoom=clamp(zoom*Math.exp(e.deltaY*.001),inSection()?.14:.33,1.85);dirty=true}
for(let id of ['fire','boost']){
 let b=$(id)
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);if(id==='fire')firing=true;else keys.boost=1}
 b.onlostpointercapture=()=>{if(id==='fire')firing=false;else keys.boost=0}
}
$('go').onclick=()=>guide()
$('pov').onclick=()=>{first=!first;dirty=true}
$('back').onclick=()=>guide(true)
$('desk').onclick=()=>{setMode('hold');pos.set(bridgeX,.128,bridgeZ-17.1);heading=0;walker.rotation.y=0}
const pad=$('pad')
function movePad(e){
 let b=pad.getBoundingClientRect(),u=2*(e.clientX-b.left)/b.width-1,v=2*(e.clientY-b.top)/b.height-1,k=max(1,Math.hypot(u,v))
 joyX=u/k;joyY=-v/k;pad.firstChild.style.transform='translate('+joyX*80+'%,'+(-joyY*80)+'%)'
}
pad.onpointerdown=e=>{unlock();pad.setPointerCapture(e.pointerId);movePad(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))movePad(e)}
pad.onlostpointercapture=()=>{joyX=joyY=0;pad.firstChild.style.transform=''}
onresize=resize;resize();setMode('model')
planet.position.set(.535,.256,-1).normalize().multiplyScalar(510).applyEuler(new T.Euler(-.55,2.49,0,'YXZ'))
render();$('loading').remove()
let last=performance.now()
function loop(t){
 let dt=min(.155,(t-last)/1000);last=t
 if(playing&&!paused){let n=Math.ceil(dt/.05);for(let i=0;i<n&&!paused;i++)tick(dt/n);dirty=true}
 if(mode==='hold'&&!closeup&&!$('manual').open&&!$('deckMap').open)travel(dt)
 if(dirty)render()
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
