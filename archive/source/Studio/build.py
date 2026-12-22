import os,base64,json,pathlib,subprocess
from pathlib import Path
os.chdir(Path(__file__).parent)
subprocess.run(['node','sculpt.mjs'],check=True)
a=json.load(open('catalog.json'))
for r in a:r['glb']=base64.b64encode(Path('Models',r['id']+'.glb').read_bytes()).decode()
script=subprocess.check_output(['npx','--no-install','esbuild','viewer.js','--bundle','--minify','--format=iife'],text=True)
Path('../Starport.html').write_text(Path('viewer.html').read_text().replace('VIEWER_PLACEHOLDER',script.replace('</script','<\\/script')).replace('INVENTORY_PLACEHOLDER',json.dumps(a,ensure_ascii=False)))
