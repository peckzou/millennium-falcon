import {caption,attribute,english} from './language.js'
// Side-mounted remote, shared by the hangar, cabin and flight deck.
// Each legend is derived from the mechanism state, including local overrides.
export const circuits=[
 ['fans','循环风机',['低速','标准','强冷'],'调整三处风机和座舱散热速度'],
 ['foot','环廊引导',['关闭','流动','常亮'],'查看走廊地板两侧的引导灯'],
 ['doors','感应舱门',['自动','全开'],'统一控制 16 扇内舱门并清除单门常开'],
 ['alarm','警报演练',['解除','演练中'],'切换红色舱灯与间歇提示音'],
 ['cart','机务车',['巡逻','跟随','待命'],'召回随行伙伴，或让它停留、继续巡逻'],
 ['holo','全息棋桌',['关闭','投影中'],'在主休息舱投射旋转的船体模型'],
 ['radio','舱内电台',['静默','星港','深空'],'切换两套合成音乐频道'],
 ['light','舱内照明',['夜航','标准','检修'],'与驾驶台 01 号旋钮联动'],
 ['dish','天线伺服',['归位','扫描'],'转动船体上方的圆碟天线'],
 ['beacons','航行灯',['关闭','开启'],'切换外壳两舷的脉冲灯'],
 ['lockers','货箱锁扣',['闭合','全开','部分开启'],'联动一、二、三号货舱的工具箱盖'],
 ['gear','起落架',['收起','放下'],'在船体展示时收放，起飞时自动收起']
]
export function buildSystems({$,state,change,command}){
 const controls=$('circuits'),buttons=[]
 const screen=$('waveform'),ctx=screen.getContext('2d')
 const read=$('telemetry'),sub=$('systemNote')
 let expiry=0,scan=-1,lastSweep=-1,lastPaint=-1
 for(const [n,[key,title,values,hint]] of circuits.entries()){
  const button=document.createElement('button')
  button.type='button';button.dataset.key=key
  button.innerHTML='<i></i><strong></strong><span></span>'
  caption(button.querySelector('strong'),title,title==='起落架'?'Gear':english(title))
  attribute(button,'title',hint)
  const explain=()=>{if(scan<0){caption(sub,hint);expiry=performance.now()+3500}}
  button.onmouseenter=explain;button.onfocus=explain
  button.onclick=()=>{change(key,(state[key]+1)%(key==='lockers'?2:values.length));update()
   log(title+'　/　'+values[state[key]])}
  controls.append(button);buttons.push(button)
 }
 function update(){
  circuits.forEach(([key,title,values],n)=>{
   const b=buttons[n],v=state[key]
   b.dataset.lit=v?'on':'off'
   caption(b.lastElementChild,values[v])
   attribute(b,'aria-label',title+' '+values[v],english(title)+' '+english(values[v]))
  })
 }
 function log(text){
  caption(read,text);expiry=performance.now()+3200
 }
 function draw(time,power){
  const w=screen.width,h=screen.height
  ctx.fillStyle='#051615';ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#173933';ctx.lineWidth=1;ctx.beginPath()
  for(let x=0;x<w;x+=21){ctx.moveTo(x,0);ctx.lineTo(x,h)}
  for(let y=0;y<h;y+=21){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  ctx.stroke()
  ctx.beginPath()
  for(let x=0;x<w;x++){
   const t=x*.023-time*3.941,y=h*.5+(Math.sin(t)*.32+Math.sin(t*2.489)*.167+Math.sin(t*6.72)*.103)*power
   ctx.lineTo(x,y)
  }
  ctx.strokeStyle=state.alarm?'#ff9d71':'#8affca';ctx.lineWidth=2.5
  ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=7;ctx.stroke();ctx.shadowBlur=0
 }
 function service(){
  scan=0;lastSweep=-1;command('test')
 }
 function refresh(dt,info){
  if(scan>=0){
   scan+=dt
   const step=Math.floor(scan*3.6)
   if(lastSweep!==step){
    if(lastSweep>=0)buttons[lastSweep].classList.remove('probe')
    lastSweep=step
    if(step>=circuits.length){
     scan=-1;lastSweep=-1
     log('巡检完成　/　12 路响应')
     caption(sub,'舱门常开 '+info.pinned+'　·　货箱开启 '+info.cases+'　·　机务车 '+info.location,
      'Held doors '+info.pinned+' · Open crates '+info.cases+' · Droid in '+english(info.location))
     command('done')
    }else{
     const [key,title,modes]=circuits[step]
     buttons[step].classList.add('probe');command('read')
     const index=String(step+1).padStart(2,'0')
     caption(read,'巡检 '+index+'　'+title+'　'+modes[state[key]],'Check '+index+'  '+english(title)+'  '+english(modes[state[key]]))
     caption(sub,circuits[step][3])
    }
   }
  }
  if(info.now-lastPaint<.072&&lastPaint>0)return
  lastPaint=info.now
  const power=17+state.fans*6+state.dish*5+state.foot*2+state.alarm*4+state.light*3+
   state.holo*6+state.radio*2+state.beacons*2+info.doorMotion*1.2+info.thrust*.22+1.43*Math.sin(info.now*2.2)
  draw(info.now,power)
  $('busLoad').textContent=Math.round(power)+'%'
  $('airSpeed').textContent=Math.round([341,944,2738][state.fans]+Math.sin(info.now*2.98)*9)
  if(scan<0&&performance.now()>=expiry){
   caption(read,info.unit+'　'+circuits[4][2][state.cart]+'　/　'+info.location)
   const angle=Math.round(info.angle*57.296)+'°'
   caption(sub,'内舱门 '+info.open+'/16　·　货箱 '+info.cases+'/3　·　天线 '+angle,
    'Doors '+info.open+'/16 · Crates '+info.cases+'/3 · Dish '+angle)
  }
 }
 $('selfCheck').onclick=service
 $('shortJump').onclick=()=>command('jump')
 function active(mode){
  update();expiry=0;lastPaint=-1
  buttons[11].disabled=mode!=='model'
  $('shortJump').disabled=mode!=='fly'
  attribute($('shortJump'),'title',mode==='fly'?'启动下一段短程跃迁':'入座驾驶后可用')
  caption($('consoleSector'),mode==='model'?'泊位':mode==='hold'?'甲板':'飞行暂停')
 }
 return {active,update,log,refresh,get testing(){return scan>=0}}
}

// Fan whirr, resonant electrical hum, short-range servo and radio voices.
export function createAmbience(audio){
 const bus=audio.createGain()
 bus.gain.value=0;bus.connect(audio.destination)
 const buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
 const data=buf.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
 const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),volume=audio.createGain()
 noise.buffer=buf;noise.loop=true;noise.connect(filter).connect(volume).connect(bus);noise.start()
 filter.type='lowpass';filter.Q.value=2.6
 const motors=[46.3,47.03,132.68,219.27].map((v,i)=>{
  const o=audio.createOscillator(),gain=audio.createGain()
  o.type=i===1?'triangle':'sine';o.frequency.value=v;gain.gain.value=.0078/(i+1)
  o.connect(gain).connect(bus);o.start()
  return {o,gain,v}
 })
 let next=0,beat=0,nextBell=0,previous=null
 function note(freq,duration,power){
  const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime
  o.frequency.value=freq;o.type='sine';g.gain.value=.00001
  g.gain.exponentialRampToValueAtTime(power,now+.06)
  g.gain.exponentialRampToValueAtTime(.00001,now+duration)
  o.connect(g).connect(bus);o.start();o.stop(now+duration)
 }
 function update(state,audible,engineering,roving,jumping){
  const t=audio.currentTime
  const signature=[audible,engineering,roving,state.fans,jumping].join('/')
  if(previous!==signature){
   previous=signature
   bus.gain.setTargetAtTime(audible?1:0,t,audible?.2:.024)
   filter.frequency.setTargetAtTime(jumping?1530:240+state.fans*136,t,.32)
   volume.gain.setTargetAtTime(jumping?.172:(.016+.013*state.fans)*(engineering?1.9:1),t,.18)
   motors.forEach(({o,gain,v},i)=>{
    o.frequency.setTargetAtTime(v*(jumping?1.87:i===2?.57+.42*state.fans:1),t,.31)
    gain.gain.setTargetAtTime(i===3?(roving?.005:.00001):(.015/(i+1))*(engineering?1.94:1),t,.12)
   })
  }
  if(!audible)return
  if(state.radio&&t>=next){
   const notes=state.radio===1?[0,7,12,15,10,7,3,12,5,12,15,19,17,15,12,7]:[0,12,10,5,7,3,10,12,-2,5,12,14,5,12,10,7]
   const base=state.radio===1?164.81:130.81
   if(beat%4===0)note(base*.5*Math.pow(2,notes[beat%16]/12),2.1,.021)
   note(base*Math.pow(2,notes[beat%16]/12),1.54,.012)
   beat++;next=t+(state.radio===1?.303:.549)
  }
  if(state.alarm&&t>=nextBell){note(554,.36,.029);note(830,.32,.011);nextBell=t+1.566}
 }
 return update
}
