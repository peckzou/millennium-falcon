"""Render a bilingual technical plate directly from the WebGL view."""
from shutil import which
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=which('chromium'),args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 t=b.new_page(viewport={'width':1580,'height':1044},device_scale_factor=2)
 t.on('pageerror',lambda e:print(e.stack,flush=True))
 t.on('console',lambda m:print(m.text[:400],flush=True) if m.type=='error' else None)
 t.set_default_timeout(320000)
 t.goto('http://localhost:3000/falcon/',wait_until='domcontentloaded')
 t.wait_for_selector('#loading',state='detached')
 t.add_style_tag(content="""
 main,.section main{background:none}
 main>*:not(#captions),#hud{display:none!important}
 #poster{position:fixed;inset:23px;border:1px solid #bdbcb9;color:#f8f4ed;pointer-events:none}
 #poster h3{margin:0;letter-spacing:.2px;font:900 32px 'DejaVu Serif'}
 #poster>div{position:absolute;top:22px;left:28px}
 #poster header{position:static;margin:10px 0;font:15px sans-serif;letter-spacing:2.2px}
 #poster small{color:#c5c0b6;font:13px monospace;letter-spacing:2.1px}
 #poster article{position:absolute;bottom:25px;right:25px;width:238px;border:1.2px solid #eee;background:#0b0c0e}
 #poster h4{font:bold 14px sans-serif;letter-spacing:1.6px;background:#eee;color:#090a0b;margin:0;padding:7px 11px}
 #poster p{display:flex;justify-content:space-between;color:#d1cec7;font-size:14px;margin:11px 15px}
 #poster strong{font:14px monospace;color:#fff}
 #poster aside{position:absolute;left:30px;bottom:26px;letter-spacing:2px;font-weight:600}
 .section #captions button{font:14px sans-serif;letter-spacing:.6px}
 #captions b{font:12px monospace;letter-spacing:1px}
 #leaderLines{stroke:#eee9dba8;stroke-width:.95}
 """)
 t.evaluate('''()=>{
 document.body.insertAdjacentHTML("beforeend", `
 <div id="poster">
 <div><h3>MILLENNIUM FALCON</h3><header>千年隼　 /　科雷利亚轻型货船</header><small>YT–1300　·　CUTAWAY STUDY</small></div>
 <article><h4>技术档案　 /　DATA FILE</h4>
 <p>船型<strong>YT-1300</strong></p>
 <p>全长<strong>34.52 m</strong></p>
 <p>视角<strong>右舷后上方</strong></p>
 </article>
 <aside>01　 /　主甲板与动力系统</aside>
 </div>`)
 const svg=document.querySelector('#leaderLines'),box=document.querySelector('#captions')
 const [az,alt]=[.959,.609],{sin,cos}=Math
 const scale=34.52/35.18
 function leader(name,x,y,z,u,v){
  x=x*scale+.56;y=y*scale+.96;z=z*scale+3.392
  const forward=x*sin(az)+z*cos(az)
  const K=522/Math.tan(14.35*Math.PI/360)/(1.32*75.9*1.54*1044/1580-forward*cos(alt)-y*sin(alt))
  const a=790+K*(x*cos(az)-z*sin(az)),b=522+K*(forward*sin(alt)-y*cos(alt))
  let el=document.createElement('button')
  el.textContent=name;el.style.left=u+'px';el.style.top=v+'px';box.append(el)
  const sy=v+16*Math.sign(b-v)
  svg.insertAdjacentHTML('beforeend',`<path d="M${u} ${sy} L${u+(a-u)*.36} ${sy} L${a} ${b}"/><circle cx="${a}" cy="${b}" r="3" />`)
 }
 leader('矩形天线',-6.446,2.448,-4.993,529,93)
 leader('中央竖井',0,2.18,0,665,134)
 leader('前部检修槽',6.234,.934,-12.713,1475,189)
 leader('冷却回路',-4.651,.958,7.937,110,685)
 leader('离子引擎',2.79,0,12.73,209,874)
 leader('右舷气闸',13.748,0,0,1112,946)
 leader('登船坡道',13.148,-2.002,4.162,628,955)
 }''')
 t.screenshot(path='Falcon-Plate.png')
 print('plate',flush=True)
 t.evaluate("document.querySelector('#poster').remove();document.querySelector('main').remove()")
 t.screenshot(path='Falcon-Section.png')
 print('clean',flush=True)
