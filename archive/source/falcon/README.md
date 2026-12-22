# Millennium Falcon · Orbital Fleet

[Fly](https://peckzou.github.io/millennium-falcon/?view=flight) · [Chase camera](https://peckzou.github.io/millennium-falcon/?view=flight&camera=chase) · [Explore](https://peckzou.github.io/millennium-falcon/) · [中文驾驶](https://peckzou.github.io/millennium-falcon/?view=flight&lang=zh)

English is the default. Select **中文** or **EN** to switch without restarting. If browser storage is available, the game remembers your choice. Use `?lang=en` or `?lang=zh` to open a specific language.

**Fly the course.** Steer through ten blue gates among the 54 ships of the fleet. Follow the cyan pointer when the next gate is out of view. Fly straight through the first two gates and then pitch up. Each gate replenishes boost, and each completed lap restores shields. The orange markers identify training drones. Approach another ship too closely and your ship brakes automatically.

| Action | Touch or mouse | Keyboard |
|---|---|---|
| Accelerate, slow down, reverse | Push the blue stick up or pull it down. Keep pulling to reverse. Release to hold thrust. | W / S |
| Steer | Move the blue stick left or right | A / D |
| Pitch | Slide the narrow trim bar beside the blue stick | Up / Down |
| Aim and fire | Hold and drag the amber stick or drag with the right mouse button | Space fires forward |
| Stop or boost | Brake or Boost | X or Shift |
| Change view or roll | Select the current camera control to cycle views | C or Q / E |
| Restart the route | Select the course readout | R |

The cockpit grips also work independently. With a standard gamepad, steer and adjust thrust on the left stick, aim with the right stick, fire with RT, brake with LT and pitch using the D-pad. Use **G** for ship systems, **B** for the console, **T** for the gunner seat and **P** to pause. In the gunner seat, WASD controls the sight. The on-screen left stick still flies the ship.

This unofficial WebGL 2 project uses separate exterior, interior and flight scenes. The layout and flight response are designed for interactive play.

## 中文说明

第一次打开时默认使用英文。点「中文」或「EN」可随时切换，不会重置位置或战绩。浏览器允许本地存储时会记住选择。使用 `?lang=zh` 或 `?lang=en` 可指定本次打开的语言。


依据上传的 Millennium Falcon Reference Pack、外观蓝图和装甲特写，用 Three.js 建模。完整船壳采用早期圆碟天线。舱室尺度为近似重建。内部、外部船体和飞行使用独立场景，舱内没有和外壳逐件套合。环廊中心线长约 43 米。走廊分成 16 段，四处径向通道连接主休息舱，03 区经斜向通道抵达偏置驾驶舱。

## 完整船体与近景

初始画面为黑色背景下的完整船体。数字 1 至 6 或「切换机位」查看各个细节。鼠标拖动旋转，滚轮缩放，按住右键或 Shift 拖动平移。触屏用双指缩放和平移。双击或按 0 恢复全景。选「步行探索」进入全高内景，从主休息舱出发。退出步行或驾驶后回到完整船体。

## 甲板索引

|编号|舱室|编号|舱室|
|---|---|---|---|
|01|前部货梯|09|超空间引擎舱|
|02|二号前货舱|10|逃生舱|
|03|驾驶舱|11|船员舱与厨房|
|04|生命维持舱|12|盥洗与水循环|
|05|右舷气闸|13|左舷气闸|
|06|登船坡道|14|动力核心舱|
|07|三号后货舱|15|通讯与电路舱|
|08|工程控制室|16|一号前货舱|

主甲板还有主休息舱和中央竖井。用甲板图选上层或下层观察位，角色先步行到竖井，舱门开启后镜头跟着角色上梯或下梯。离开射击座位后，在观察位按 F 回主甲板。舱门宽度、环廊走向、观察位和生活设施按游戏通行需求设计。外气闸、逃生舱和坡道的外壳始终密封。货梯可升降货物。

## 比例和版本

采用参考包 IMG-05 参考图右下角标注的 34.52 米为船体总长。网页与 GLB 使用同一缩放，导入时请保留根节点的变换。圆形雷达和三组起落架参照早期外观。座舱细节以 IMG-03 为参考，主休息舱的缝制靠垫、扶手和棋桌造型参照 IMG-04 园区实景。参考素材来自不同版本，未提供每个构件的工程尺寸。

Falcon.glb 包含外壳、玻璃、装甲贴图和展开的起落架。Cabin.glb 是单独的舱内静态场景，可用于查看和编辑。表面油污与粗糙度的着色器、实时光影、仪表、行走角色和飞行训练在网页版中运行。Pilot.glb 是另存的静态飞行员，保留分组关节和服装零件。人物采用原创的橙色飞行服和带面罩的头盔。

## 操作

- 点击右上角「切换机位」，可依次检查货叉、外窗、雷达、散热阵列、引擎和起落架。步行模式下可切换棋桌、环廊、驾驶舱与飞行员近景。按 Esc 回到角色。V 键可直接查看飞行员，拖动旋转，滚轮或双指缩放。
- H 键或眼睛按钮可隐藏界面。按 H 或将鼠标移到右上角点击「显示界面」恢复。

- 点「步行探索」进入主休息舱。WASD 或屏幕摇杆行走，拖动画面环顾，Q / E 或左右箭头转向。Shift 加快速度，C 切换第一与第三人称。跟随镜头靠墙时自动切换到角色视角。
- M 或「甲板导航」显示当前位置与朝向，点击图上分区或列表按钮可自动走到目标。选「环廊巡游」会先到舰首，再沿环廊走完一圈。
- 点「前往驾驶舱」或按 F 沿走廊自动行走。手动移动或拖动镜头可随时停止。到驾驶座旁再按 F 或点「入座驾驶」。暂停菜单的「离开座位」会结束当前训练，回到驾驶舱内。
- 船体展示页拖动或双指缩放，点「开始驾驶」直接进入驾驶舱。驾驶时用 W / S 调节推力，A / D 转向，上下方向键控制俯仰，Shift 加力，X 刹停，空格向前开火，按住鼠标右键拖动瞄准并开火，Q / E 倾斜机身，C 依次切换驾驶舱、追尾和后排视角，V 在驾驶舱与后排视角之间切换，P 或 Esc 暂停。手机拖动屏幕控制方向，按住开火键射击。目标变黄时可辅助瞄准。击破一波无人机后恢复部分护盾。

## 主休息舱的伙伴与藏品

在首页或步行时按 **L** 查看展柜。点击模型或名称选一位随行伙伴，再点「一起探索」结伴走环廊，或点「登上射击台」让它陪你训练。可选的三位原创伙伴各有自己的动作和声音。弧光靠球轮移动，铆钉以履带行进，司仪会挥手招呼。也可以换回 K-07 机务车。

点击「熄灭光剑」或「点亮光剑」同步控制展柜两侧的青色和紫色光剑。展柜内还有旋转星图和悬浮训练球。光剑仅供展示。

## 连续登梯与入座

- 首页、步行或飞行时按 **T**。在主甲板上会先走到中央竖井。按 **M** 选「下层观察位」可以看沿梯下降的路线。
- 进入竖井后，镜头连续跟拍约 17 秒。角色交替攀梯、跨上平台、坐下，座椅沿滑轨前移。双手握杆后，角色依次拨动开关并打出三次训练脉冲，镜头随后从肩侧移到第一人称。
- 按 **P** 暂停，**H** 隐藏界面。想提前接手时按 **Enter**。接管后按 **V** 在肩后和第一人称之间切换，按 1–4 或点击开关看角色伸手操作。空格或屏幕「开火」可发射训练光束。点「重演」从头观看。

## 双握把操纵杆与射击台

- 左杆上推加速，左右转向，下拉减速。持续下拉，推力过零后进入倒飞。松开保持推力。左杆旁的竖条控制俯仰。
- 按住右杆开火并拖动瞄准。左右杆可以同时操作，也可以直接拖动座舱的蓝色左握把和红色右握把。按 V 可从后排观察飞行员的动作。
- 标准手柄用左摇杆转向和调推力，右摇杆瞄准，右扳机开火，左扳机制动，十字键控制俯仰。
- 星轨舰队有 54 艘飞船和 10 个蓝色导航环。按顺序穿环，留意青色方向箭头。前两个环可直飞，随后抬高机头。过环恢复推进储能，完成一圈恢复护盾。接近舰体会自动制动。按 R 或点底部航程表返回起点。

飞行时按 **T**，或点「射击台 T」。在这个位置，屏幕左杆仍可驾驶，右杆可瞄准并开火。拖动座位前的握把或使用 WASD 可单独转动瞄准视角。松手会停在当前方向。再次按 T 回原驾驶视角。左屏显示相对于机身的方向与俯仰，右屏显示热量、累计击破与命中信号。

|射击台按键|功能|
|---|---|
|左上 / 1|切换连发和三次脉冲|
|左下 / 2|切换辅助与手动|
|右上 / 3|在原视野和两倍放大之间切换|
|右下 / 4|转回船头正前方。手动转向可中断回中|

步行时可按 **M**，选择「上层观察位」或「下层观察位」。抵达竖井会自动开始登梯。按 P 暂停并选择「离开座位」可回到对应观察位。两层共用同一训练场景和操控逻辑。

## 全船系统与伙伴

在船体、步行或飞行画面按 G 打开「全船系统」，再按一次或按 Esc 收起。打开面板时步行和飞行暂停，设备继续运转。「系统巡检」会逐项读取当前开关状态。

- 在主休息舱将「机务车」从巡逻切到跟随，再收起面板。按 M 选择工程控制室，所选伙伴会沿着通道跟上，经过舱门时触发感应开门。甲板图上的绿点标记伙伴。直接点击伙伴也可以切换跟随、待命、巡逻。
- 12 组开关包括循环风机、环廊引导、感应舱门、警报演练、机务车、全息棋桌、舱内电台、舱内照明、天线伺服、航行灯、货箱锁扣与起落架。风机档位也影响飞行时的散热。起落架在船体展示中可收放，飞行中自动收起。
- 16 扇内舱门自动开合。按门旁发光按键可让单扇门保持开启，再按一次解除。切换全船舱门模式会清除单门常开设置。
- 靠近舱内设备按 R 或点击按钮。01 区升降托盘，02、07、16 区开合工具箱，05、10、13 区启动气密自检，06 区切换蓝色登船引导灯、琥珀色离船引导灯和熄灯。K-07 是本项目原创的机务车，设备行为按游戏交互设计。
- 飞行中按 J 或点「短程跃迁」。约 4.6 秒后切换星区并回到原视角，当前波次的目标重新生成，保留累计击破数。再次跃迁需等待 8 秒。

## 舱内设备和驾驶台

靠近休息舱棋桌按 R 开关船体投影。进入工程控制室或动力核心舱可切换能源分配，进入超空间引擎舱可调整巡航推力，通讯与电路舱可改变雷达量程。生命维持舱、船员舱与厨房、盥洗与水循环舱可调节灯光。按 R、点操作提示或点设备的小屏幕即可切换。变更会同步到驾驶舱，在本次打开页面期间保留。

在驾驶座旁按 R 或 B 检查驾驶台上的 38 个控件。按 F 出发。飞行中按 B 暂停并近看仪表，B 或 Esc 返回飞行。用鼠标点选 3D 控件，手机竖屏可用下方的大按钮。方向辅助、推力和脉冲参数均按训练玩法设定，参考图未标明逐键原始功能。其余侧壁及顶棚上的细小开关是布景。

|快捷键|主控|作用|
|---|---|---|
|1|舱内照明|夜航、标准、检修|
|2|雷达量程|200、500、900 米，显示本轮训练的目标|
|3|转向响应|平稳、灵敏|
|4|巡航推力|17、32、56 米每秒|
|5|能源分配|均衡、护盾优先、推进优先|
|6|脉冲模式|连发、每组三次脉冲，过热会暂停并自动冷却|
|7|瞄准辅助|手动或辅助|
|8|飞行显示|精简或完整|

中排 18 个按键可直接选定照明、量程、转向、推力、能源与脉冲的 16 种预设。两个红色 RST 分别恢复左侧 01–04 和右侧 05–08 的默认设置。四块指针表从左到右对应速度、推进储能、护盾、热量。中央屏幕同步显示上述数值和训练统计。

最下排有 12 个实体按键。前 11 个与全船系统的对应开关联动，最右侧按键短暂点亮驾驶台指示灯，便于检查。

## Credits · 素材与来源

- The flight course, fleet models and orbital horizon are adapted from the public [Minest Orbital Fleet project](https://focusboard-drab.vercel.app/interactive-3d/orbit/index.html) ([download](https://focusboard-drab.vercel.app/interactive-3d/downloads/Fleet.zip)). This version integrates the Falcon, instanced rendering, signed thrust, two-stick controls and drone training.
- [Solar System Scope, Earth Clouds](https://www.solarsystemscope.com/textures/) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The shader layers and recolors the clouds.
- The [Earth surface image](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg) comes from Three.js examples.

## 运行与构建

使用支持 WebGL 2 的浏览器。可直接打开离线单文件 Falcon.html，也可在源码目录运行 python -m http.server 3000 --directory app 并访问 http://localhost:3000/falcon/ 。

首次安装依赖时执行 npm ci。修改 falcon 目录中的 game.js、rig.js、machinery.js、systems.js、station.js、boarding.js、collection.js、language.js、controls.js、formation.js、orbit.js 或 transit.js 后执行 bash falcon/build.sh。执行 python falcon/package.py 生成离线网页与源码包。贴图已预生成。falcon/sky.py、falcon/finish.py、falcon/patina.py 和 falcon/surfaces.py 依赖 numpy、scipy、Pillow。导出模型时，将 falcon/export.txt 临时追加到 game.js 源码中并构建，在浏览器控制台调用 exportHull() 下载外壳，调用 exportHull(true) 下载舱内模型，调用 exportHull('pilot') 下载飞行员模型。

## 发布静态网页

在源码根目录执行 `npm ci` 和 `bash falcon/build.sh` 后，运行 `python falcon/pages.py`。生成的 `millennium-falcon` 目录与 `Falcon-Pages.zip` 均含网页、脚本、10 张贴图、使用说明与 Three.js 许可。将目录内容放在 GitHub 仓库 gh-pages 分支根目录，在 Settings → Pages 选择 Deploy from a branch、gh-pages、/ (root)。各项资源均使用相对路径，支持项目子目录。
