"""Stage only the static runtime for a repository-root GitHub Pages deployment."""
from pathlib import Path
from shutil import copyfile
from hashlib import sha256
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
web = root / "app/falcon"
target = root / "millennium-falcon"
target.mkdir(exist_ok=True)
files = ["index.html", "game.js", "sky.jpg", "metal.jpg", "world.jpg", "armor.jpg",
         "patina.jpg", "grating.jpg", "alloy.jpg", "lining.jpg", "earth.jpg", "clouds.jpg"]
for name in files:
    copyfile(web / name, target / name)
# Changing the script version avoids reusing an older JS bundle with new markup.
page = target / "index.html"
version = sha256((target / "game.js").read_bytes()).hexdigest()[:12]
page.write_text(page.read_text().replace('src="game.js"', f'src="game.js?v={version}"'))
copyfile(root / "node_modules/three/LICENSE", target / "THREE-LICENSE.txt")
(target / ".nojekyll").write_bytes(b"")
guide = (root / "falcon/README.md").read_text()
intro = guide[:guide.index("依据上传")]
guide = guide[guide.index("## 完整船体"):guide.index("## 运行与构建")]
guide = guide[:guide.index("## 比例和版本")] + guide[guide.index("## 操作"):]
intro += """[登上射击台](https://peckzou.github.io/millennium-falcon/?view=station&crew=host&lang=zh) · [下层入口](https://peckzou.github.io/millennium-falcon/?view=station&deck=lower&crew=track&lang=zh) · [伙伴与藏品](https://peckzou.github.io/millennium-falcon/?view=crew&lang=zh)

本项目属于非官方互动习作。船体长度按 34.52 米建模。内外景为独立场景，舱室尺度、操作逻辑与飞行参数根据体验设计。

在支持 WebGL 2 的浏览器中打开。GitHub Pages 的发布目录为 gh-pages 分支根目录。也可在下载并解压后，进入该目录执行 `python -m http.server 3000`，访问 <http://localhost:3000/>。

"""
(target / "README.md").write_text(intro + guide + "本项目的 3D 渲染使用 [Three.js](https://threejs.org/)，见 [第三方许可](THREE-LICENSE.txt)。\n")
with ZipFile(root / "Falcon-Pages.zip", "w", ZIP_DEFLATED) as package:
    for name in files + [".nojekyll", "README.md", "THREE-LICENSE.txt"]:
        package.write(target / name, name)
