// Orbital Fleet's ten-gate course, rescaled into the Falcon's meter-based scene.
// Keep the formation and planet in separate spaces so the horizon stays distant.
import * as T from 'three'
import {formation} from './formation.js'
const vec=(...args)=>new T.Vector3(...args)
const route=[[0,2,35],[0,2,20],[0,7,2],[-5,8,-19],[-19,5,-39],[-36,4,-47],[-48,1,-26],[-38,3,-3],[-25,5,19],[-12,3,41]]
const origin=vec(0,2,55)
export function orbitalFlight(scene,sky,tex,planet,notify,tone){
 const frame=new T.Group(),horizon=new T.Group()
 scene.add(frame);sky.add(horizon)
let globe=new T.Mesh(new T.SphereGeometry(318,180,112),new T.ShaderMaterial({
uniforms:{cloud:{value:tex.clouds},land:{value:tex.earth}},
vertexShader:`varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalMatrix*normal;p=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(p,1.);}`,
fragmentShader:`varying vec2 v;varying vec3 n,p;uniform sampler2D cloud,land;
void main(){
vec3 N=normalize(n);float f=max(0.,dot(N,normalize(-p)));vec2 t=v*vec2(1.,1.)+vec2(.1,0.);
float c=texture2D(cloud,t).r*.64+texture2D(cloud,fract(t*4.)).r*.42+texture2D(cloud,fract(t*17.)).r*.28+texture2D(cloud,fract(t*37.)).r*.16;
float g=texture2D(land,v).g;
vec3 col=mix(vec3(.026,.075,.18),vec3(.14,.23,.34),g*.74);
col=mix(col,vec3(.54,.68,.84),min(1.,c));
float s=dot(N,normalize(vec3(-.56,.85,-.48)));
col*=.18+.69*smoothstep(-.15,.86,s);
col+=vec3(.085,.24,.52)*exp(-f*7.)+vec3(.29,.63,.98)*exp(-f*27.);
col+=vec3(.95,.52,.28)*pow(max(0.,dot(N,normalize(vec3(-.23,.9,.37)))),29.)*(.15+c)*.48;
gl_FragColor=vec4(col,1.);}`
}))
globe.position.set(0,-350,-294);globe.rotation.set(1.63,-1.03,.21)
globe.material.uniforms.cloud.value.wrapS=T.RepeatWrapping
let air=new T.Mesh(new T.SphereGeometry(332,128,96),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
vertexShader:'varying vec3 origin;varying vec3 v; void main(){origin=modelViewMatrix[3].xyz;v=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(v,1.);}',
fragmentShader:'varying vec3 origin;varying vec3 v;void main(){float d=length(cross(normalize(v),origin))-318.;gl_FragColor=vec4(.15,.49,1.,exp(-abs(d)*.32)*.68);}' }))
air.position.copy(globe.position);horizon.add(air)
 horizon.add(globe)
 // Wrap a sparse cloud of fixed dust around the camera. Translating in
 // either direction gives a speed cue without a screen-space blur pass.
 const dust=new T.BufferGeometry(),dustPos=[]
 let seed=45371
 for(let i=0;i<4200*3;i++){
  seed=(seed*16807)%2147483647
  dustPos.push((seed/2147483647-.5)*230)
 }
 dust.setAttribute('position',new T.Float32BufferAttribute(dustPos,3))
 const motes=new T.Points(dust,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`varying float a;
   void main(){
    vec3 d=mod(position-cameraPosition+115.,230.)-115.;
    float r=length(d);
    a=.52*smoothstep(3.,20.,r)*(1.-smoothstep(55.,110.,r));
    gl_Position=projectionMatrix*viewMatrix*vec4(d+cameraPosition,1.);
    gl_PointSize=clamp(58./max(1.,r),1.,2.3);
   }`,
  fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.48,.68,1.,a);}`
 }))
 motes.frustumCulled=false;frame.add(motes)
 const segment=new T.TorusGeometry(37,.55,6,21,.437)
 const gates=route.map((p,i)=>{
  const g=new T.Group()
  g.position.copy(vec(...p).sub(origin).multiplyScalar(10))
  g.lookAt(i?vec(...route[i-1]).sub(origin).multiplyScalar(10):vec())
  const mat=new T.MeshBasicMaterial({color:0x82edff})
  for(let j=0;j<12;j++){
   const arc=new T.Mesh(segment,mat)
   arc.rotation.z=j*Math.PI/6;g.add(arc)
  }
  frame.add(g)
  return {g,mat,n:vec(0,0,1).applyQuaternion(g.quaternion)}
 })
 let fleet,stage=0,laps=0,active=false
 const v=vec(),old=vec(),now=vec(),inverse=new T.Quaternion(),local=vec()
 function markers(){
  gates.forEach(({g,mat},i)=>{
   g.visible=i===stage||i===(stage+1)%gates.length
   mat.color.setHex(i===stage?0x72f2ff:0x28748c)
  })
 }
 function display(on,sector=0){
  active=on
  if(on&&!fleet){fleet=formation();frame.add(fleet.group)}
  frame.visible=on;horizon.visible=on&&sector===0
  planet.visible=!horizon.visible
 }
 function reset(position,q){
  frame.position.copy(position);frame.quaternion.copy(q)
  inverse.copy(q).invert();horizon.quaternion.copy(q)
  stage=0;laps=0;markers()
 }
 function move(pos,velocity,dt){
  if(!active){pos.addScaledVector(velocity,dt);return false}
  old.copy(pos).sub(frame.position).applyQuaternion(inverse)
  now.copy(old).addScaledVector(v.copy(velocity).applyQuaternion(inverse),dt)
  for(const m of fleet.ships){
   v.copy(now).sub(m.position)
   if(v.lengthSq()>m.reach*m.reach)continue
   if(local.copy(v).applyQuaternion(m.inv).divide(m.radii).lengthSq()<1){
    pos.addScaledVector(v.normalize().applyQuaternion(frame.quaternion),1.6)
    velocity.setScalar(0)
    notify('接近舰体 · 自动制动','Proximity brake · Fleet vessel')
    return true
   }
  }
  pos.copy(now).applyQuaternion(frame.quaternion).add(frame.position)
  const {n,g}=gates[stage],goal=g.position
  const a=n.dot(v.copy(old).sub(goal)),b=n.dot(v.copy(now).sub(goal))
  if(a*b<=0&&a!==b&&v.copy(old).lerp(now,a/(a-b)).distanceTo(goal)<37){
   stage=(stage+1)%gates.length
   if(!stage)laps++
   markers()
   if(stage===2)notify('通过 2 / 10 · 抬高机头','2 / 10 · Pitch up')
   else notify(stage?'通过导航环 '+stage+' / 10':'完成第 '+laps+' 圈',stage?'Gate cleared · '+stage+' / 10':'Lap '+laps+' complete')
   tone(458,stage?990:1480,.26,.067)
  }
  return false
 }
 const goal=vec()
 function next(){return goal.copy(gates[stage].g.position).applyQuaternion(frame.quaternion).add(frame.position)}
 function hud(ctx,cam,w,h){
  if(!active)return
  const target=next(),p=v.copy(target).project(cam)
  const behind=p.z>1
  const x=p.x*(behind?-1:1),y=-p.y*(behind?-1:1)
  if(behind||Math.abs(x)>.76||Math.abs(y)>.5){
   const angle=Math.atan2(y*h,x*w||1)
   ctx.save();ctx.translate(w*(.5+.365*Math.cos(angle)),h*(.5+.218*Math.sin(angle)));ctx.rotate(angle)
   ctx.fillStyle='#76f6ff';ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-8,-8);ctx.lineTo(-4,0);ctx.lineTo(-8,8);ctx.fill();ctx.restore()
  }
 }
 display(false)
 return {reset,move,display,next,hud,get stage(){return stage},get laps(){return laps},get active(){return active},
  updateHeight(h){if(fleet)fleet.height.value=h}}
}
