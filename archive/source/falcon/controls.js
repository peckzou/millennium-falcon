// One pointer per stick. Capture the pointer on its original surface, even if
// the other thumb crosses it or the pilot is dragging the actual cockpit mesh.
export function twinControls($,canUse,unlock){
 const clamp=v=>Math.min(1,Math.max(-1,v))
 const axis=(v,dead=.07)=>Math.abs(v)<dead?0:clamp(Math.sign(v)*(Math.abs(v)-dead)/(1-dead))
 const held=new Map()
 const channels=['helm','aim','pitch'].map(id=>({el:$(id+'Pad'),id,x:0,y:0}))
 function paint(p,x,y,on){
  const prev=p.el.dataset.active
  if(p.x===x&&p.y===y&&prev===String(on))return
  p.x=x;p.y=y;p.el.dataset.active=String(on)
  p.el.style.setProperty('--x',x)
  p.el.style.setProperty('--y',y)
 }
 function drag(e){
  const r=held.get(e.pointerId)
  if(!r)return false
  let x=r.p.id==='pitch'?0:(e.clientX-r.x)/r.size,y=(r.y-e.clientY)/r.size
  const mag=Math.max(1,Math.hypot(x,y))
  paint(r.p,axis(x/mag),axis(y/mag),true)
  return true
 }
 function release(e){
  const r=held.get(e.pointerId)
  if(!r)return false
  held.delete(e.pointerId);r.p.held=false;paint(r.p,0,0,false)
  return true
 }
 function start(i,e,surface){
  const p=channels[i]
  if(!canUse()||p.held)return
  unlock();e.preventDefault()
  const target=surface||p.el,b=p.el.getBoundingClientRect()
  const x=surface?e.clientX:b.left+b.width/2,y=surface?e.clientY:b.top+b.height/2
  target.setPointerCapture(e.pointerId)
  p.held=true
  held.set(e.pointerId,{p,x,y,size:surface?Math.max(44,Math.min(106,innerHeight*.114)):b.height*.365})
  drag(e)
 }
 channels.forEach(({el},i)=>{
  el.onpointerdown=e=>start(i,e)
  el.onpointermove=drag
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=release
  el.oncontextmenu=e=>e.preventDefault()
 })
 let usePad=false
 const axisInput={yaw:0,thrust:0,pitch:0,x:0,y:0,fire:false,boost:false,brake:false}
 function sample(){
  const [helm,aim,tilt]=channels
  let pad=null
  try{pad=Array.from(navigator.getGamepads?.()||[]).find(g=>g&&g.mapping==='standard')}catch{}
  const lx=axis(pad?.axes[0]??0,.15),ly=-axis(pad?.axes[1]??0,.15)
  const rx=axis(pad?.axes[2]??0,.15),ry=-axis(pad?.axes[3]??0,.15)
  const padFire=!!pad?.buttons[7]?.pressed,padBrake=!!pad?.buttons[6]?.pressed,padBoost=!!pad?.buttons[5]?.pressed
  if(pad||usePad){
   const paintFree=(p,x,y,down)=>{if(!p.held)paint(p,x,y,!!(down||x||y))}
   paintFree(helm,lx,ly,false);paintFree(aim,rx,ry,padFire)
   paintFree(tilt,0,Number(!!pad?.buttons[12]?.pressed)-Number(!!pad?.buttons[13]?.pressed),false)
   usePad=!!pad
  }
  Object.assign(axisInput,{yaw:helm.x,thrust:helm.y,pitch:tilt.y,x:aim.x,y:aim.y,
   fire:padFire||aim.held,boost:padBoost,brake:padBrake})
  return axisInput
 }
 function reset(){
  held.clear()
  for(const ch of channels){ch.held=false;paint(ch,0,0,false)}
  Object.assign(axisInput,{yaw:0,thrust:0,pitch:0,x:0,y:0,fire:false,boost:false,brake:false})
 }
 reset()
 return {sample,start,drag,release,reset,state:axisInput}
}
