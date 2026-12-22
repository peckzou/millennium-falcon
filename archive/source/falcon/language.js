// Display strings only. Deck names and switch positions used by the simulation stay stable.
const words = {
 '请在支持 WebGL 2 的浏览器中开启硬件加速':'Enable hardware acceleration in a browser that supports WebGL 2.',
 '整船':'Full ship','前部货叉':'Mandibles','驾驶舱外壳':'Cockpit hull','装甲与雷达':'Armor & dish','散热阵列':'Heat vents','离子引擎':'Ion engines','起落架':'Landing gear',
 '角色跟随':'Follow','全息棋桌':'Holo table','伙伴与藏品':'Crew & relics','飞行员':'Pilot',
 '伙伴与藏品　L':'Crew & relics  L','返回步行　L':'Back to deck  L','查看飞行员　V':'Pilot view  V','返回角色　V':'Back to crew  V',
 '弧光':'Arc','铆钉':'Rivet','司仪':'Herald','机务车':'Droid','熄灭光剑':'Sabers off','点亮光剑':'Sabers on',
 '前部货梯':'Freight lift','二号前货舱':'Cargo bay 02','驾驶舱':'Cockpit','生命维持舱':'Life support',
 '右舷气闸':'Starboard airlock','登船坡道':'Boarding ramp','三号后货舱':'Cargo bay 03','工程控制室':'Engineering',
 '超空间引擎舱':'Hyperdrive','逃生舱':'Escape pod','船员舱与厨房':'Crew & galley','盥洗与水循环':'Water systems',
 '左舷气闸':'Port airlock','动力核心舱':'Power core','通讯与电路舱':'Communications','一号前货舱':'Cargo bay 01',
 '主甲板':'Main deck','主休息舱':'Main lounge','中央竖井':'Central shaft','上层观察位':'Upper station','下层观察位':'Lower station',
 '环廊巡游':'Tour the ring','环形走廊':'Ring corridor','驾驶舱通道':'Cockpit access','▲   BOW   /   舰首':'▲   BOW',
 '请移动一步后重试':'Move a step and try again','停止行走':'Stop','返回主甲板':'Main deck','入座驾驶  F':'Take seat  F','前往驾驶舱':'To cockpit',
 '第三人称':'Third person','第一人称':'First person','驾驶台':'Console','调节观察舱照明':'Station lights',
 '关闭全息图':'Hide hologram','启动全息图':'Show hologram','降下货梯':'Lower lift','升起货梯':'Raise lift',
 '切换坡道引导灯':'Ramp lights','合上货箱':'Close crate','打开货箱':'Open crate','气密自检':'Seal test',
 '恢复感应':'Auto doors','保持舱门开启':'Hold door open','全息船体已启动':'Hologram on','全息船体已关闭':'Hologram off',
 '货箱已解锁':'Crate unlocked','货箱已合拢':'Crate closed','气密自检进行中':'Testing seal','保持开启':'Held open','全船常开中':'All doors open','气密正常':'Seal intact',
 '货梯上行':'Lift rising','货梯下行':'Lift descending','登船引导已关闭':'Ramp lights off','登船方向 · 跟随蓝灯':'Boarding · Follow blue lights','离船方向 · 跟随琥珀灯':'Exit · Follow amber lights',
 '机务车开始巡逻':'Droid on patrol','机务车正在跟随':'Droid following','机务车原地待命':'Droid standing by',
 '瞄准镜 · 2 倍':'Optics · 2×','瞄准镜 · 标准':'Optics · 1×','射击台 · 返回正前方':'Gunner · Centering',
 '驾驶位 T':'Pilot  T','射击台 T':'Gunner  T','肩后视角 V':'Shoulder  V','第一人称 V':'First person  V',
 '射击台已接管　·　V 查看角色　·　1 – 4 拨杆':'In control · V for view · 1–4 for switches','已返回驾驶位':'Back in the cockpit',
 '进入竖井':'Entering the shaft','沿梯下降':'Climbing down','沿梯攀升':'Climbing up','踏上平台':'Onto the platform',
 '入座':'Taking a seat','握杆':'Taking the controls','拨动开关':'Flipping switches','训练射击':'Practice burst','接管射击台':'Taking over',
 '三连发':'Burst','连发':'Auto','辅助':'Assist','手动':'Manual','还原':'Zoom out','放大':'Zoom in','归位中':'Centering','回中':'Center',
 '驾驶台　/　飞行已暂停':'Console  /  Paused','驾驶台　/　停靠':'Console  /  Docked','继续飞行　B':'Resume  B','离开控制台　B':'Back  B',
 '护盾耗尽':'Shields down','飞行暂停':'Paused','重新出发':'Restart','继续飞行':'Resume','冷却中':'Cooling','击破　+1':'Hit  +1','追尾视角':'Chase','后排视角':'Rear seat',
 '环星港':'Orbital Port','琥珀星带':'Amber Belt','青蓝双星':'Azure Twins','北冕星云':'Corona Nebula','跃迁引擎冷却中':'Hyperdrive cooling down',
 '跃迁引擎充能':'Charging hyperdrive','已抵达':'Arrived','跃迁':'Jump','启动下一段短程跃迁':'Jump to the next sector','入座驾驶后可用':'Take the pilot seat first','泊位':'Docked','甲板':'On deck',
 // Instruments and their help lines.
 '舱内照明':'Lighting','夜航':'Night','标准':'Normal','检修':'Service','调节舱内工作灯，影响驾驶舱与步行甲板':'Set the brightness in the cockpit and on deck.',
 '雷达量程':'Radar range','改变中央圆形雷达的显示范围':'Set the range of the center radar.',
 '转向响应':'Steering','平稳':'Smooth','灵敏':'Quick','改变转向速度与自动回正的力度':'Adjust turning speed and how fast the controls return to center.',
 '巡航推力':'Thrust','低速':'Low','巡航':'Cruise','高速':'High','设定松开加速键后的巡航速度':'Set cruising speed after you release boost.',
 '能源分配':'Power','均衡':'Balanced','护盾':'Shields','推进':'Boost','选择护盾恢复或推进储能优先':'Prioritize shield recovery or boost recharge.',
 '脉冲模式':'Fire mode','短点射':'Burst','切换虚构光束的连发或三次脉冲':'Choose continuous fire or a three-pulse burst.',
 '瞄准辅助':'Aim assist','切换训练无人机的方向辅助':'Toggle tracking assistance for training drones.',
 '飞行显示':'Display','精简':'Minimal','完整':'Full','切换飞行标记与边缘方向提示':'Toggle flight markers and offscreen indicators.',
 '指示灯自检':'Lamp test','右侧 05 – 08':'Right 05–08','左侧 01 – 04':'Left 01–04','恢复默认':'Reset defaults','预设':'Preset',
 '点击仪表控件　·　1 – 8 主控　·　底排为全船系统':'Select a control · 1–8 for main controls · Ship systems on the bottom row',
 '指示灯自检　·　短暂点亮指示灯，保持所有设置':'Lamp test · Lights all indicators briefly and keeps your settings.',
 '风机':'FANS','导灯':'PATH','舱门':'DOOR','警报':'ALRM','小车':'BOT','投影':'HOLO','电台':'COM','照明':'LITE','天线':'DISH','航灯':'NAV','货箱':'BAY','灯检':'TEST',
 // Ship systems.
 '循环风机':'Fans','强冷':'Max','调整三处风机和座舱散热速度':'Adjust the three fans and cockpit cooling.',
 '环廊引导':'Path lights','关闭':'Off','流动':'Chase','常亮':'Steady','查看走廊地板两侧的引导灯':'Set the guide lights along the corridor floor.',
 '感应舱门':'Doors','自动':'Auto','全开':'All open','统一控制 16 扇内舱门并清除单门常开':'Set all 16 doors and clear individual overrides.',
 '警报演练':'Alarm','解除':'Clear','演练中':'Drill','切换红色舱灯与间歇提示音':'Toggle red lighting and the audible alert.',
 '巡逻':'Patrol','跟随':'Follow','待命':'Stay','召回随行伙伴，或让它停留、继续巡逻':'Call your droid, tell it to stay or send it on patrol.',
 '投影中':'On','在主休息舱投射旋转的船体模型':'Project a rotating ship model in the lounge.',
 '舱内电台':'Radio','静默':'Mute','星港':'Starport','深空':'Space','切换两套合成音乐频道':'Choose between two onboard music channels.',
 '与驾驶台 01 号旋钮联动':'Linked to knob 01 in the cockpit.',
 '天线伺服':'Dish','归位':'Parked','扫描':'Scan','转动船体上方的圆碟天线':'Rotate the dish on top of the hull.',
 '航行灯':'Nav lights','开启':'On','切换外壳两舷的脉冲灯':'Toggle the pulsing lights on both sides of the hull.',
 '货箱锁扣':'Crates','闭合':'Shut','部分开启':'Mixed','联动一、二、三号货舱的工具箱盖':'Control lids in cargo bays 01, 02 and 03.',
 '收起':'Up','放下':'Down','在船体展示时收放，起飞时自动收起':'Adjust on the hull view. The gear retracts on takeoff.',
 '巡检完成　/　12 路响应':'Check complete  /  12 online'
}

const storageKey='falcon.language'
const query=new URLSearchParams(location.search).get('lang')
const valid=code=>code==='en'||code==='zh'
let saved
try{saved=localStorage.getItem(storageKey)}catch{}
let language=valid(query)?query:valid(saved)?saved:'en'
const bindings=new Map(),listeners=[]
export const onLanguage=fn=>listeners.push(fn)
export const isEnglish=()=>language==='en'
// The rig composes its short readouts from names, states and descriptions.
export function english(source){
 if(Object.hasOwn(words,source))return words[source]
 return source.split(/(　| · )/).map(part=>part==='　'?'  ':words[part]??part).join('')
}
export const tr=source=>isEnglish()?english(source):source

function paint(node,slot,{zh,en}){
 const value=isEnglish()?en:zh
 if(slot==='text'){
  if(node.textContent!==value)node.textContent=value
 }else if(node.getAttribute(slot)!==value)node.setAttribute(slot,value)
}
// Keep the current source for transient messages as well as permanent controls.
// Language changes only repaint strings and panel textures, never reset the simulation.
function bind(node,slot,zh,en){
 let slots=bindings.get(node)
 if(!slots){slots=new Map();bindings.set(node,slots)}
 const old=slots.get(slot)
 if(old&&old.zh===zh&&old.override===en)return
 const pair={zh,en:en??english(zh),override:en}
 slots.set(slot,pair);paint(node,slot,pair)
}
export const caption=(node,source,en)=>bind(node,'text',source,en)
export const attribute=(node,slot,source,en)=>bind(node,slot,source,en)

function toggleLabels(){
 document.documentElement.lang=isEnglish()?'en':'zh-CN'
 for(const button of document.querySelectorAll('.locale')){
  button.lang=isEnglish()?'zh-CN':'en'
  button.title=isEnglish()?'Switch to Chinese':'切换为英文'
  button.setAttribute('aria-label',isEnglish()?'Switch to Chinese · 中文':'切换为英文 · English')
  button.querySelector('span').textContent=isEnglish()?'中文':'EN'
 }
}
function toggle(){
 language=isEnglish()?'zh':'en'
 try{localStorage.setItem(storageKey,language)}catch{}
 // A deep link can set its initial language. Keep its other options on reload.
 if(valid(query))try{
  const url=new URL(location.href)
  url.searchParams.set('lang',language)
  history.replaceState(history.state,'',url)
 }catch{}
 toggleLabels()
 for(const [node,slots] of bindings){
  if(!node.isConnected){bindings.delete(node);continue}
  for(const [slot,pair] of slots)paint(node,slot,pair)
 }
 for(const fn of listeners)fn()
}

export function setupLanguage(){
 for(const el of document.querySelectorAll('[data-zh]'))caption(el,el.dataset.zh,el.textContent)
 for(const slot of ['title','aria-label','content']){
  for(const el of document.querySelectorAll('[data-zh-'+slot+']')){
   attribute(el,slot,el.getAttribute('data-zh-'+slot),el.getAttribute(slot))
  }
 }
 for(const el of document.querySelectorAll('.locale'))el.onclick=e=>{toggle();if(e.detail)el.blur()}
 toggleLabels()
}
