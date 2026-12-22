import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const $=s=>document.querySelector(s),data=window.inventory,host=$('main')
const render=new T.WebGLRenderer({canvas:$('canvas'),antialias:true,alpha:true,preserveDrawingBuffer:true})
render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.03
render.setPixelRatio(Math.min(2,devicePixelRatio))
const scene=new T.Scene,cam=new T.PerspectiveCamera(29,1,.001,200)
const env=new T.PMREMGenerator(render),room=new RoomEnvironment()
scene.environment=env.fromScene(room,.025).texture;room.dispose();env.dispose()
scene.environmentIntensity=.87
const controls=new OrbitControls(cam,render.domElement)
const sun=(hex,l,x,y,z)=>{let q=new T.DirectionalLight(hex,l);q.position.set(x,y,z);scene.add(q)}
sun(0xffeed9,2.31,4,7,4);sun(0x91c9ff,3.8,-3,3,-5);sun(0x94c8ff,.74,-5,1,3)
scene.add(new T.HemisphereLight(0xf2f6ff,0x5e7592,.48))
const loader=new GLTFLoader()
let model,idx=0,bounds,diameter,ticket=0,wire=false
const draw=()=>render.render(scene,cam)
function reset(back=false) {
 if(!model)return
 const c=bounds.getCenter(new T.Vector3()),d=bounds.getSize(new T.Vector3()),ship=idx===10
 const extent=Math.max(d.y,ship?d.z*.95:0,(ship?15:Math.hypot(d.x,d.z*.45))/cam.aspect)
 const dist=(extent*.573/Math.tan(cam.fov*Math.PI/360)+Math.min(d.y,d.z)*.42)
 cam.position.set(back?-.39:ship?.7:.36,ship?.69:idx<2||idx===8?.31:.128,back?-1:1).normalize().multiplyScalar(dist).add(c)
 controls.target.copy(c);cam.near=dist/1500;cam.far=dist*9;cam.updateProjectionMatrix()
 controls.minDistance=dist*.072;controls.maxDistance=dist*3;controls.update();draw()
}
function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();reset()}
function release(obj){
 if(!obj)return;scene.remove(obj)
 obj.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
}
function bytes(k){return Uint8Array.from(atob(data[k].glb),s=>s.charCodeAt(0))}
function lines(){model.traverse(o=>{if(o.isMesh)o.material.wireframe=wire});draw()}
async function pick(k){
 let key=++ticket
 const gltf=await loader.parseAsync(bytes(k).buffer,'')
 if(key!==ticket){release(gltf.scene);return}
 release(model);model=gltf.scene;idx=k
 scene.add(model);bounds=new T.Box3().setFromObject(model,true)
 const r=data[k]
 const dims=bounds.getSize(new T.Vector3).toArray()
 if(!dims.every((v,i)=>Math.abs(v-r.dims[i])<.001))throw Error(r.id+' units mismatch')
 const a=$('nav').children
 for(let i=0;i<a.length;i++)a[i].setAttribute('aria-pressed',String(i===k))
 $('h1').textContent=r.name;$('#num').textContent=String(idx+1).padStart(2,0)+'   /   11'
 $('#spec').textContent=r.dims.map(d=>d.toFixed(3)).join(' × ')+' m'
 $('#info').textContent=r.triangles.toLocaleString()+' TRI  /  '+r.nodes+' NODES'
 $('#dl').download=r.id+'.glb'
 if($('#dl').href)URL.revokeObjectURL($('#dl').href)
 $('#dl').href=URL.createObjectURL(new Blob([bytes(k)],{type:'model/gltf-binary'}))
 resize();lines()
 return dims
}
data.forEach((r,i)=>{const b=document.createElement('button');b.onclick=()=>pick(i);b.innerHTML='<small>'+String(i+1).padStart(2,0)+'</small>'+r.name.split(' · ')[0];$('nav').appendChild(b)})
$('#wire').onclick=e=>{wire=!wire;e.currentTarget.setAttribute('aria-pressed',String(wire));lines()}
$('#reset').onclick=()=>reset()
$('#back').onclick=()=>reset(true)
$('#light').onclick=()=>{host.classList.toggle('bright');draw()}
controls.addEventListener('change',draw)
window.addEventListener('resize',resize)
window.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')pick((idx+(e.key==='ArrowRight'?1:10))%data.length)})
window.studio={pick,reset,photo:()=>render.domElement.toDataURL('image/png')}
pick(0).then(()=>document.body.dataset.ready='yes')
