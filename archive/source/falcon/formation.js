// Ship geometry and deterministic plating from the Minest Orbital Fleet client.
// The Falcon shares the same renderer. Each class has just two instanced draws.
import * as T from 'three'
export function formation(){
const V=(...x)=>new T.Vector3(...x),pi=Math.PI,{sin,cos}=Math
let seed=143,R=()=> (seed=seed*16807%2147483647)/2147483647
function paint(n,draw){
 let el=document.createElement('canvas');el.width=el.height=n;draw(el.getContext('2d'),n)
 let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
const plating=paint(1024,(c,n)=>{
 c.fillStyle='#202432';c.fillRect(0,0,n,n)
 for(let y=0;y<n;){
 let h=(1+Math.floor(R()*5))*16
 for(let x=0;x<n;){
 let w=(1+Math.floor(R()*9))*32,l=110+R()*85
 c.fillStyle='rgb('+l+','+(l+4)+','+(l+10)+')';c.fillRect(x,y,w-2,h-2)
 c.fillStyle='#ffffff55';c.fillRect(x,y,w,1)
 c.fillStyle='#22293677'
 if(R()<.34)for(let i=0;i<6;i++)c.fillRect(x+6+i*4,y+5,2,h*.36)
 if(R()<.23)c.fillRect(x+w-12,y+4,6,h-10)
 if(R()<.1){c.fillStyle='#fee4ab';c.fillRect(x+3,y+3,w*.3,2)}
 x+=w
 }y+=h}
 for(let i=0;i<65000;i++){c.fillStyle=R()<.5?'#ffffff18':'#00000022';c.fillRect(R()*n,R()*n,R()*4,1)}
})
const hull=new T.MeshStandardMaterial({map:plating,metalness:.43,roughness:.42,vertexColors:true,side:T.DoubleSide}),
lights=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
let ship,parts,engines
const steel=0x8493a8,deep=0x272f40,edge=0xc7d1d9,black=0x101623,amber=0xffda9c,blue=0xa9e6ff
function start(name){
 ship=new T.Group;ship.name=name;parts=[[],[]];engines=[]
}
function face(col,a,b,c,d,lit=false){
 let u=V(...a),n=V(...b).sub(u).cross(V(...c).sub(u)).normalize(),color=new T.Color(col)
 let ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z)
 for(let p of d?[a,b,c,a,c,d]:[a,b,c]){
 let [x,y,z]=p
 parts[+lit].push(x,y,z,n.x,n.y,n.z,...color.toArray(),(ax>ay&&ax>az?y:x)*.127,(az>ax&&az>ay?y:z)*.127)
 }
}
function finish(){
 for(let i=0;i<2;i++){
 let g=new T.BufferGeometry,data=parts[i]
 for(let [key,offset,size] of [['position',0,3],['normal',3,3],['color',6,3],['uv',9,2]]){
 let arr=new Float32Array(data.length/11*size)
 for(let j=0;j<data.length/11;j++)for(let k=0;k<size;k++)arr[j*size+k]=data[j*11+offset+k]
 g.setAttribute(key,new T.BufferAttribute(arr,size))
 }
 let m=new T.Mesh(g,i?lights:hull);m.name=i?'Windows':'Armor';ship.add(m)
 }
 ship.userData.engines=engines
 return ship
}
function box(col,x,y,z,w,h,l,lit=false){
 let p=Array.from({length:8},(_,i)=>[x+(i&1?.5:-.5)*w,y+(i&2?.5:-.5)*h,z+(i&4?.5:-.5)*l])
 for(let f of [[0,2,3,1],[4,5,7,6],[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4]])face(col,...f.map(i=>p[i]),lit)
}
function loft(rows,wing=false,tint=steel){
 let last
 for(let [z,x,y,w,h] of rows){
 let section=[[-1,-.33],[-.67,-1],[.67,-1],[1,-.33],[1,.33],[.67,1],[-.67,1],[-1,.33]].map(([a,b])=>wing?[z,y+b*h,x+a*w]:[x+a*w,y+b*h,z])
 if(last)for(let i=0;i<8;i++){
 let j=(i+1)%8
 face([3,7].includes(i)?deep:[0,4].includes(i)?edge:tint,last[i],last[j],section[j],section[i])
 }
 if(!last||z===rows.at(-1)[0])for(let i=1;i<7;i++)face(deep,section[0],section[i],section[i+1])
 last=section
 }
}
function engine(x,y,z,r){
 engines.push([x,y,z,r])
 function p(i,t,d){return [x+r*t*cos(pi*i/12),y+r*t*sin(pi*i/12),z+r*d]}
 for(let i=0;i<24;i++){
 let j=i+1
 let k=i+.72
 for(let [t,u,v,w,m] of [[1.16,-2.08,1.071,-.76,deep],[1.071,-.76,1.09,-.69,steel],[1.09,-.69,1.09,-.63,i%3===0?amber:edge],[1.07,-.46,.97,.09,steel],[.97,.09,.85,.12,deep],[.85,.12,.81,.12,i%2?blue:edge]]){
 face(m,p(i,t,u),p(k,t,u),p(k,v,w),p(i,v,w),m===amber||m===blue)
 }
 for(let [a,b,c,d,m] of [[1.12,-3,1,-.6,steel],[1,-.6,1.05,-.53,edge],[1.05,-.53,.94,.06,deep],[.94,.06,.8,.06,i%3?edge:deep],[.8,.06,.72,-.28,blue],[.72,-.28,.61,.04,deep],[.61,.04,.01,.04,0xffffff]])
 face(m,p(i,a,b),p(j,a,b),p(j,c,d),p(i,c,d),m===blue||m===0xffffff)
 }
}
function windows(a,b,y,z,step,scale,axis=0){
 for(let i=a;i<b;i+=step){
 if(R()<.34)continue
 let l=step*(.16+R()*.75),c=R()<.17?blue:R()<.48?amber:0xfff3df
 if(axis)face(c,[z,y,i],[z,y+scale,i],[z,y+scale,i+l],[z,y,i+l],true)
 else face(c,[i,y,z],[i+l,y,z],[i+l,y+scale,z],[i,y+scale,z],true)
 }
}
start('Horizon')
loft([[-13,0,0,.16,.18],[-9,0,.08,2,.91],[-3,0,.18,4.1,1.83],[4,0,.2,4.8,2.1],[8,0,.5,3.8,1.44],[9,0,.6,2,.96]])
for(let s of [-1,1]){
 const stations=[[0,-12,8,0,2],[4,-8,7,.12,1.58],[8,-4,5,.18,1.16],[13,.4,5.2,.36,.7],[18,3.1,6.6,.98,.48],[22,5.4,8,1.68,.31],[24,7.1,8.6,2.16,.10]]
 for(let i=1;i<stations.length;i++){
 let a=stations[i-1],b=stations[i]
 let p=(t,l,h)=>{let [x,f,k,y,r]=a.map((v,j)=>v+(b[j]-v)*t);return [x*s,y+h*r,f+(k-f)*l]}
 for(let d of [-1,1]){
 for(let [l,m,h,k,c] of [[0,.1,.08,.55,edge],[.1,.45,.55,1,steel],[.45,.82,1,.76,steel],[.82,.97,.76,.38,edge],[.97,1,.38,.24,deep]]){
 face(c,p(0,l,d*h),p(1,l,d*h),p(1,m,d*k),p(0,m,d*k))
 for(let j=0;j<4;j++){
 let t=j*.25+.007,q=t+.231
 face(R()<.5?0x667586:0x9daaaf,p(t,l,d*(h+.035)),p(q,l,d*(h+.035)),p(q,m,d*(k+.035)),p(t,m,d*(k+.035)))
 }}
 face(steel,p(0,.965,d*.41),p(1,.965,d*.41),p(1,1.04,d*.26),p(0,1.04,d*.26))
 }
 face(black,p(0,1,-.24),p(1,1,-.24),p(1,1,.24),p(0,1,.24))
 face(steel,p(0,0,-.08),p(1,0,-.08),p(1,0,.08),p(0,0,.08))
 for(let j=0;j<36;j++){
 let t=j/36,u=t+.022
 if(j%4===0)face(steel,p(t,1.01,-.24),p(t+.009,1.01,-.24),p(t+.009,1.01,.24),p(t,1.01,.24))
 for(let h of [-.14,0,.13])if(R()<.66)face(R()<.73?amber:0xfff7ee,p(t,1.002,h),p(u,1.002,h),p(u,1.002,h+.065),p(t,1.002,h+.065),true)
 }
 }
 for(let i=0;i<5;i++){
 let x=(.77+i*1.52)*s,z=10.3-i*.97,y=.62-i*.12,r=.81-i*.064
 loft([[z-9,x*.72,y,.2,.34],[z-4,x,y,r*1.32,r*1.38],[z-.67,x,y,r,r]],false,deep)
 engine(x,y,z,r)
 }
 for(let j=0;j<260;j++){
 let x=R()*6+.26,z=R()*9-4
 let y=2.14-x*.16+.16*cos(z*.49)
 box(R()<.38?deep:steel,x*s,y,z,.08+R()*.29,R()*.34,.16+R()*.94)
 if(R()<.29)box(amber,x*s,y+.18,z,.07,.04,.15,true)
 }
 for(let j=0;j<3;j++){
 let w=1.85-j*.44
 box(deep,s*w*.5,2.5+j*.32,1,w,.34,3-j*.42)
 windows(s<0?-w:0,s<0?0:w,2.52+j*.32,2.502-j*.21,.13,.062)
 }
 for(let j=0;j<8;j++)box(steel,s*(.18+R()*.8),3.4,.5+R(),.029,R()*1.85,.03)
}
for(let s of [-1,1]){
 for(let j=0;j<16;j++){
 let x=s*(8.3+j*.243),y=1.335-.023*j,z=1.48+j*.094
 box(deep,x,y,z,.184,.12,.98)
 box(steel,x,y+.05,z,.145,.06,.79)
 box(j%4===0?amber:deep,x,y+.06,z+.52,.12,.055,.044,j%4===0)
 }
 for(let j=0;j<6;j++){
 box(deep,s*(.79+j*.39),2.29,4.84,.24,.18,1.62)
 box(edge,s*(.79+j*.39),2.38,4.86,.15,.025,1.37)
 }
}
const mother=finish()
start('Vesper')
loft([[-9,0,0,.07,.08],[-5,0,0,1.16,.89],[-1,0,0,1.65,1.44],[5,0,0,1.8,1.7],[6,0,0,1.4,1.4]])
for(let s of [-1,1]){
 for(let d of [-1,1]){
 loft([[-8,0,.15*d,.21,.08],[-2,0,.83*d,1.72,.47],[4,0,1.1*d,1.94,.67],[5.6,0,1.16*d,1.33,.45]])
 loft([[-2,s*.64,d*1,.1,.16],[3,s*1.3,d*1.8,.27,.92],[7,s*2.6,d*3,.09,.25],[8,s*2.89,d*3.36,.03,.05]],false,steel)
 }
 for(let i=0;i<24;i++){
 let z=-5+i*.43,x=(1.23+Math.min(i*.048,.61))*s
 box(black,x,0,z,.18,1,.44)
 box(edge,x*1.064,0,z,.09,1,.062)
 for(let h=-2;h<=2;h++)if(R()<.75)box(R()<.34?0xfff6e9:amber,x+s*.104,h*.16,z+.19,.02,.076,.29,true)
 }
 for(let i=-1;i<=1;i++)engine(s*.82,i*.99,6.55-Math.abs(i)*.28,.52)
}
engine(0,0,6.88,.44)
for(let s of [-1,1]){
 for(let j=0;j<22;j++){
 let z=-1+j*.26
 box(j%5?deep:edge,s*.718,1.39+j*.023,z,.51,.082,.15)
 box(j%4?steel:deep,s*1.694,.638,z,.14,.13,.19)
 }
 for(let j=0;j<7;j++)box(amber,s*.18,1.761,2.15+j*.19,.08,.078,.11,true)
}
const escort=finish()
start('Kestrel')
loft([[-5,0,0,.04,.04],[-2,0,0,.49,.43],[1.7,0,0,.77,.66],[3.1,0,0,.53,.52]],false,edge)
loft([[-2.71,0,.34,.06,.1],[-1,0,.56,.35,.36],[.43,0,.56,.45,.26],[1.1,0,.51,.23,.07]],false,black)
for(let s of [-1,1]){
 loft([[0,.12,0,2.45,.3],[2*s,1.25,0,1.36,.17],[5*s,3.84,-.72,.57,.095],[5.42*s,4.78,-.93,.03,.025]],true,edge)
 loft([[0,1.8,-.23,.72,.13],[s*1.24,2.68,-.99,.32,.07],[s*2.9,4.26,-2.47,.04,.021]],true,steel)
 box(blue,s*4.94,-.65,4.32,.25,.062,.07,true)
 for(let j=0;j<7;j++)box(deep,.64*s,.16,.3+j*.21,.29,.27,.089)
}
loft([[.5,0,.53,.15,.1],[1.82,0,1.22,.12,.91],[3.14,0,1.67,.075,.69],[3.44,0,2.34,.03,.04]],false,deep)
engine(0,0,3.54,.69)
for(let s of [-1,1]){
 for(let i=0;i<11;i++){
 let a=i*.13
 box(i%4?steel:edge,s*.36,.49,1.15+a,.085,.086,.082)
 }
 box(steel,s*.26,.78,-.85,.046,.04,.65)
 box(amber,s*.49,.395,-.61,.035,.035,.36,true)
 for(let j=0;j<4;j++){
 let k=2.35+j*.17
 let y=.169-.275*(k-2)
 face(j===1?0xdd8647:deep,[s*k,y,k*.87-1.44],[s*(k+.1),y-.027,k*.87-1.33],[s*(k+.1),y-.027,k*.87+.31],[s*k,y,k*.87+.24])
 }
}
for(let s of [-1,1]){
 for(let j=0;j<8;j++){
 let z=-1.74+j*.22
 box(j%2?deep:edge,.457*s,.238,z,.078,.078,.13)
 }
 for(let [a,b,y,h,w,l] of [[-2.71,-1,.44,.92,.045,.28],[-1,.43,.92,.82,.28,.34],[.43,1.1,.82,.58,.34,.21]]){
 face(edge,[s*w,y+.014,a],[s*(w-.048),y+.014,a],[s*(l-.048),h+.014,b],[s*l,h+.014,b])
 }
 for(let j=0;j<8;j++){
 let x=.64+j*.14
 let z=.12+x*.565,y=.31-.065*x
 face(deep,[x*s,y,z-.34],[(x+.086)*s,y-.005,z-.29],[(x+.086)*s,y-.005,z+.68],[x*s,y,z+.62])
 }
}
for(let j of [-1,.43])box(steel,0,j<0?.918:.82,j,j<0?.56:.69,.047,.063)
const scout=finish()
 // Preserve the fleet layout after the original star field's random samples.
 for(let i=0;i<6400*3;i++)R()
 const ships=[]
 function put(type,x,y,z,size,angle,bank,bright=1){
  const position=V(10*x,10*(y-2),10*(z-55)), scale=10*size
  const q=new T.Quaternion().setFromEuler(new T.Euler(.035,angle,bank))
  const matrix=new T.Matrix4().compose(position,q,V(scale,scale,scale))
  const radii=type===mother?V(23,2.45,11.3):type===escort?V(2.4,2.1,8):V(4,.88,4.2)
  radii.multiplyScalar(scale).addScalar(12)
  ships.push({type,position,matrix,bright,scale,inv:q.invert(),radii,reach:Math.max(...radii.toArray())})
 }
put(mother,0,0,0,1,-.16,-.08)
put(escort,-14,-7,15,.73,.22,.13)
put(escort,19,-8,3,.81,-.79,-.24)
put(scout,10,-6,21,.56,-.2,.29)
put(scout,-19,5,4,.33,.22,-.4)
put(mother,-48,-8,-59,.7,.52,.07)
put(mother,24,10,-55,.52,.15,.08)
for(let i=0;i<47;i++){
 let x=(R()-.5)*128,y=(R()-.62)*52,z=-18-R()*78
 if(Math.abs(x)<19&&Math.abs(y)<9)y-=17
 put(i%3?scout:escort,x,y,z,.14+R()*.45,R()*1.52-.83,R()*.89-.46,1.6)
}
 const group=new T.Group()
 const points=[],sizes=[]
 for(const type of [mother,escort,scout]){
  const matches=ships.filter(m=>m.type===type)
  for(const part of type.children){
   const batch=new T.InstancedMesh(part.geometry,part.material,matches.length)
   batch.name=type.name+' / '+part.name
   matches.forEach((m,i)=>batch.setMatrixAt(i,m.matrix))
   group.add(batch)
  }
  for(const m of matches)for(const [x,y,z,r] of type.userData.engines){
   points.push(...V(x,y,z+r*.27).applyMatrix4(m.matrix).toArray())
   sizes.push(7.6*m.scale*r)
  }
 }
 const enginePoints=new T.BufferGeometry()
 enginePoints.setAttribute('position',new T.Float32BufferAttribute(points,3))
 enginePoints.setAttribute('diameter',new T.Float32BufferAttribute(sizes,1))
 const height={value:900}
 group.add(new T.Points(enginePoints,new T.ShaderMaterial({
  uniforms:{height},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`attribute float diameter;uniform float height;
   void main(){vec4 c=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*c;
    gl_PointSize=clamp(diameter*height*.5*projectionMatrix[1][1]/max(.1,-c.z),2.,230.);}`,
  fragmentShader:`void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
    vec3 blue=vec3(.15,.39,1.)*pow(1.-d,3.)+vec3(.8,.95,1.)*exp(-d*d*14.);
    gl_FragColor=vec4(blue,1.);}`
 })))
 return {group,ships,height}
}
