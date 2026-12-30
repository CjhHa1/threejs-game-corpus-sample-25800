# HANDOFF — Beacon Tide《烽潮灯塔》

## 会话 3（2026-12-30）已完成（本轮试玩打磨）

### 1. 标题页：隐藏游戏 HUD + 船/灯塔完整入画不挡字
- `src/ui/hud.ts`：所有 HUD 包进独立容器 `#game-hud`，新增 `setVisible(v)` / `isVisible()`；标题阶段强制 `display:none`（构造即隐藏零闪现），`startRun` 才打开。
- `src/ui/screens.ts`：标题改为**左栏文案 + 左侧渐暗遮罩**（`#title-copy` 右边界约 353px），不再把文字压在画面中心的桅杆/帆布上。
- 标题实景布光与构图（`src/game.ts` `setupTitleScene()` + `src/systems/camera.ts` `configureTitle`）：
  - 船锚泊在碎浪屿外侧（距岛心约 91m 的安全水面），船头朝左舷后 3/4 朝向镜头，满鼓双帆展示；碎浪屿灯塔预点亮暖光与双层旋转光束作为实景背景（出航 `resetRun` 完整复位灯芯/光束/警示红闪/塔窗）。
  - 相机距船 31m、fov 50，基于船与灯塔视线角平分线向左偏转瞄准点：船投影在画面右侧（x≈856，桅顶 y≈176、船尾水线 y≈656），灯塔在画面右中（x≈613，顶 y≈86、基座 y≈305），两者完全错开且远离标题文字。微小正弦环绕摆动不破坏构图。
- 光束末端硬切梯形修掉：新增 `beamFadeTexture()`（alphaMap 纵向渐隐），宽晕/亮芯双层光束向远端平滑归零；`lampLight` 强度调至 680（decay 1.7）避免暖光把岛顶漂白。

### 2. 帆船 3D 精细建模 + 曲面鼓风帆 + 索具（`src/entities/ship.ts`）
- **船体**：26 站 × 18 段参数化放样曲面船壳（圆舭、舷弧外飘、尾封板、船首柱、水下红铜防污漆色），贴合舷弧的木甲板、内外舷墙板、两道护舷木、黄铜栏杆立柱、龙骨与可动舵叶。
- **舱室与灯光细节**：船尾圆角舱室 + 黄铜框暖光舷窗（舷侧 6 个铜圈舷窗 + 舱侧/船尾共 8 扇方窗 + 天窗）、10 根辐条手柄**舵轮**（随转舵实时转动）+ 罗经柜暖玻璃罩、甲板天窗/货舱盖/盘绳圈/铁箍木桶/系缆桩/铁锚、左红右绿舷灯。
- **船尾舱灯**：铜底座/顶盖、玻璃发光灯芯（呼吸闪烁）、4 根铜护栏风灯框、柔光光晕 sprite 与暖点光（`PointLight`）+ 全船柔和冷色补光避免死黑。
- **桅杆与索具**：锥形主桅 + 铁箍环 + 横撑木/桅楼托板、左右各 3 根支索（shrouds）+ 横绳梯（ratlines，`LineSegments` 一次绘制）+ 桅顶副支索 + 后支索 + 双层森林前支索 + 首斜桁与斜桁牵索（bobstay）、随帆桁末端实时更新的后下角操纵索（sheet）。
- **曲面鼓风主帆（斜桁四角帆）**：18×22 细分网格，`sin(πu)^0.85·sin(πv)^0.72` 三维吃风鼓度 + 外弧后缘（roach），随帆量平滑收放帆高/帆脚比例；斜桁（gaff spar）长度与姿态实时匹配帆顶边；四条帆边细绳（boltrope）每帧跟随顶点。前三角帆同样改为 14×18 曲面网格，后下角随受风侧向偏移，鼓风方向与主帆一致。帆布使用 512px 编织/幅缝/缩帆带/角补纹理 + 凹凸贴图 + 暖色透光自发光。
- 桅顶信号旗改为细分曲面实时迎风抖动。

### 3. 跟拍不再“帆侧看消失”（`src/systems/camera.ts` + `ship.ts`）
- 原因排查：旧跟拍在船正后方，帆桁默认角接近 0 时主帆平面与视线平行；且主帆组 `this.boom` 漏挂到 `hullMesh` 下导致主帆未渲染（本轮已修复 `this.hullMesh.add(this.boom)`）；`snapFollow` 传 `maxSpeed=0` 导致相机位置 NaN 整屏纯色（已修并加除零保护）；航行中漏传真实 `dt` 导致帆角收敛极慢（已改为传真实 `dt`，并新增 `snapSails()` 在开局/标题页立即对齐目标帆位）。
- 现行方案：
  - 主帆桁保留最小横倾角 `|boomAngle| ≥ 0.5 rad`（28°），吃风鼓度增强，即使低帆量也有体积感。
  - 相机改为**帆桁反侧 3/4 跟拍**（`camSide` 平滑选择 `-sign(boomAngle)`，横向偏置 12.4m、后距 23.5m+速度加成、高 13.4m），视线斜穿帆面夹角稳定在约 55°~85°，同时完整露出桅顶信号旗（帆顶屏幕 y≈176）与船尾水线（HUD 上方）。`startRun` / QA 传送通过 `snapFollow` / `snapCameraToShip` 立即吸附机位。

### 4. 灯塔石砌灯室与岛屿/礁石层次（`src/world/islands.ts`、`src/world/textures.ts`）
- **石砌塔身**：24m 高 32 边锥形塔，512px 石砖砌缝 + 红白环带纹理（multiply 保留砖缝）配合同步凹凸贴图；三层八角石砌基座、拱形木门与石拱框、台阶、4 道石腰线、4 扇窄窗（点亮后透暖光）。
- **挑台与灯室**：16 个石牛腿悬挑 + 圆盘走廊 + 双层铁艺圆环 + 28 根 `InstancedMesh` 栏杆立柱；石砌灯室座圈 + 半透明玻璃圆柱 + 12 根铜竖梃 + 5 道横环 + 内部旋转的菲涅尔透镜组（同心棱镜环 + 铜框 + 灯芯球 `lampMesh`）+ 铜檐口 + Lathe 曲面铜穹顶（8 条铜穹棱）+ 铜顶球与避雷针。
- **状态复位可靠化**：`LighthouseState` 新增 `lampMesh` / `optic` / `lampWindows`，`Islands.resetLighthouses()` 统一复位（`game.ts` 不再按 `position.y` 查找灯芯）。
- **守塔人石屋**：石砌墙身、双坡石板屋顶、烟囱、木门、暖窗与窗台、门前石板广场/台阶与屋外油桶。
- **岛屿与礁石层次**：9 层窄檐陡崖（陡直岩壁 + 三道薄岩理挑檐 + 草顶平台，跨层纵向连续岩柱噪声避免斜拉黑三角，水平沉积色带顶点色 + 层状礁石纹理）；64 块/岛的岸滩与崖棱棱角碎石通过 3 个全局 `InstancedMesh` 合批渲染（仅 3 次 draw call）；去掉了原先露出浪谷形成“圆盘”的浅水圆柱。航道暗礁改为 1 主 4 副层理棱台石 + 水底湿石 + 白沫圈的组合礁石。
- **雨丝修正**（`src/systems/particles.ts`）：雨幕由方形 `Points` 改为 `LineSegments` 细长随风倾斜雨丝。

### 5. 底部 UI 不重叠
- 根因：按键说明用 `textContent` 写 `\n` 未设 `pre-line` 导致不换行、整行横铺。
- 修复：左下说明卡改为 3 行显式短 `<div>`（宽 ~133px，`#hud-controls`），底部中央帆量/调帆卡加 `#hud-sail-card` 并略收窄（x 492–788），右下静音钮 `#hud-mute`；交互提示抬至 `bottom:106px` 高于帆量卡；Toast 改为顶部 11% 深色小胶囊避免压桅顶。

## 验证状态（会话 3）
- `npx tsc --noEmit && npm run build` ✅ 0 错误（产物 `dist/assets/index-DsJplpzQ.js` 613.62 kB）。
- `npm run playtest` ✅ `report.json` `ok: true`、`errorCount: 0`（本次因同机其他任务并发抢占 CPU/GPU 在第 1 次尝试发生浏览器进程被外部关闭，内置重试机制在第 2 次完整跑通，`attempts: 2`；playtest 已带 `finally` 清理 browser/server 与最多 3 次重试）。
- 新增并全部通过的断言：
  - `titleHudHidden: true`（标题 HUD 隐藏）、`titleSubjectsInFrame: true`（船心/桅顶/水线与灯塔基座/顶部 5 点全在 1280×720 安全区内）、`titleClearOfCopy: true`（全部在标题文案右边界 +20px 以外）、`titleSubjectSeparation: true`（船与灯塔屏幕横向间距 >110px）。
  - `hudVisibleInGame: true`；`bottomNoOverlap1280` 与 `bottomNoOverlap1024` 的 `overlaps` 均为 `[]`。
  - 主帆屏幕投影跨度 `sailSpanAtStart = 102×242.8px`、`sailSpanAfterInput = 110.8×228.5px`（阈值 ≥50 / ≥45px，彻底告别细线侧看）。
  - 输入像素差 `inputDiffRatio = 0.8991`（>0.02）、`stateProgressed: true`、`lightWorked: true`（点灯后 lit=1、stage=1，且重开后标题预点亮已正确清零）、`stormStage: true`（第二座后 stage=2）。
- 截图已刷新到 `qa_screenshots/`：`01_title.png`、`02_gameplay_start.png`、`03_after_input.png`、`04_sea_chart.png`、`05_lighthouse_lit.png`（点灯近景+斜雨丝）、`06_storm_driftwood.png`（雷暴+雨丝+第二灯塔光束）、`07_pause.png`，并删除了旧版残留的 `06_pause.png`。已人工逐张查看：主帆/前帆曲面饱满可见、索具清晰、标题无 HUD 且双主体完整错层入画、底部无重叠、雨丝非方块。

## 历史会话摘要
- 会话 1：建立 PRD 与完整 Vite+TS+Three 游戏循环（风/调帆/4 阶段天气/灯油/补给/海图/音效）。
- 会话 2：修耐久条渐变被清空 bug；灯塔双层光束与辉光；罗盘目标针与调帆绿标；雷击落点预警圈；漂流浮木障碍与 `06_storm_driftwood` 截图链路。

## 下一会话可选打磨项
1. **灯塔近景细节展示**：QA 截图 05 目前船距岛心 `radius+24`（灯塔约占屏高 1/3）；如需看菲涅尔透镜细节可把截图机位再推近或加一张纯灯塔特写。
2. **海图底部提示位置**：`src/ui/chart.ts` 羊皮纸海图底部操作说明略低于图纸下缘，可内移到羊皮纸内或紧贴卡片底部。
3. **海面反光规则感**：高光网格感略强（`oceanNormalTexture` 周期正弦），可用非周期 Perlin/多频噪声法线进一步柔化。
4. **玩法深度**：抢风转向（穿越正顶风线）短暂失速反馈、灯塔间航段计时奖励（延续会话 1/2 设想）。
5. **性能**：近景跟随帆面每帧 `computeVertexNormals()`（约 437 + 315 顶点，开销很小）；若后续再加密帆面网格可改用手工解析法线减少 CPU 占用。
