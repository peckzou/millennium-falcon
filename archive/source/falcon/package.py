from pathlib import Path
import base64,json,zipfile
p=Path('app/falcon')
imgs={f.stem:'data:image/jpeg;base64,'+base64.b64encode(f.read_bytes()).decode() for f in p.glob('*.jpg')}
js=(p/'game.js').read_text().replace('</script','<\\/script')
html=(p/'index.html').read_text().replace('<script type="module" src="game.js"></script>','<script type="module">globalThis.files='+json.dumps(imgs)+';\n'+js+'</script>')
(p/'Falcon.html').write_text(html)
with zipfile.ZipFile(p/'Falcon.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in [*Path('falcon').glob('*'),*p.glob('*.jpg'),p/'index.html',p/'game.js','package.json','package-lock.json','node_modules/three/LICENSE']:
  z.write(f)
