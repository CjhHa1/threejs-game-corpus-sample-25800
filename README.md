# High-Quality 3D Web Game Production Corpus (3-Game Sample)

本仓库包含同一套可复用工作流与 Skills 驱动产出的 **3 款完整可玩 3D 网页游戏**（Vite + TypeScript + Three.js，100% 程序化建模/纹理/音效、零外部 CDN/私有素材依赖），以及全部 **409 次**脱敏模型调用记录、自动化试玩报告、工作流脚本与复现审计脚本。

## 1. 在线直接试玩（GitHub Pages）

- **三款游戏聚合试玩门户**：<https://cjhha1.github.io/threejs-game-corpus-sample-25800/>
- **Game 01 · 烽潮灯塔（Beacon Tide）**：<https://cjhha1.github.io/threejs-game-corpus-sample-25800/beacon-tide/>
- **Game 02 · 湾岸漂移（Wangan Drift）**：<https://cjhha1.github.io/threejs-game-corpus-sample-25800/wangan-drift/>
- **Game 03 · 冰霜中继（Frost Relay）**：<https://cjhha1.github.io/threejs-game-corpus-sample-25800/frost-relay/>

## 2. 执行工具、模型与抓包环境声明

| 维度 | 说明 |
|---|---|
| **执行工具（Execution Harness）** | `Claude Code 2.1.201`（以 `--setting-sources project` 隔离本地全局配置） |
| **游戏代码与数据合成模型（上游模型）** | **非闭源国产模型**：`kimi-k3`、`kimi-k3.2-flash`（全程 **0 次** Claude / GPT / Gemini 模型调用，代理层强制校验前缀白名单并拒绝闭源模型） |
| **Skills 打磨说明** | 3 个共享 Skills（`skills/`）在开工前与迭代间打磨，同步内置于各游戏 `.claude/skills/` 中完整交付 |
| **通信抓包工具** | `capture/http_trace_proxy.py`（自有授权环境下透明 HTTP/SSE 反向代理，与 mitmproxy 同类，完整记录 Agent 与上游模型实际收发的 HTTP 请求与 SSE 重组响应；本机环境安全策略拦截了 `mitmdump` 外连，故采用等价透明代理） |
| **脱敏处理** | 交付前自动移除全部 API Key、认证头、`cache_task_id`、内网网关域名与本机绝对路径，保留完整请求/响应消息、工具调用与文件写入路径以供对照复核 |
| **使用权与训练授权** | 3 款游戏的源码、程序化资产、工作流/Skills 与脱敏轨迹均为原创自产，无第三方私有资产依赖，授出交付与模型训练使用权（见 `LICENSE`） |

## 3. 三款游戏交付总览与会话轨迹衔接

每款游戏均从一句简短自然语言需求开始，全部会话合计后续用户输入均严格 **≤ 3 轮**，后续会话均由上游 AI 生成的 `PRD.md`、`HANDOFF.md`、源码与 `qa_screenshots/` 衔接，无人工离线修改代码回填。

| 游戏目录 | 题材与核心玩法 | 会话顺序与人工介入 | 跨会话记忆机制 | 上游模型 | HTTP/SSE 调用数 | 构建与无头试玩 |
|---|---|---|---|---|---|---|
| `games/game_01_beacon_tide/` | **烽潮灯塔**：3D 风暴海域帆船探索，风向调帆、海图导航、耐久/灯油管理、4 阶段风暴升级点亮 4 座灯塔 | `session_01`（初始简短需求）→ `session_02`（第 1 轮简短反馈）→ `session_03`（第 2 轮简短反馈），共 **2/3 轮** | `PRD.md` + `HANDOFF.md` + `qa_screenshots/` + 源码 | `kimi-k3` (s1–s2) + `kimi-k3.2-flash` (s3) | **106**（33 + 34 + 39） | `tsc`/`build` PASS；`playtest` 全项 PASS（0 错误） |
| `games/game_02_wangan_drift/` | **湾岸漂移**：3D 夜间高架/跨海斜拉桥/海岸山道/隧道 3 圈漂移赛车，手刹连击攒氮气 vs 3 AI，第 2 圈海雾、第 3 圈斜雨湿滑 | `session_01`（初始简短需求，单轮直出完整成品），共 **0/3 轮** | 单会话内 `PRD.md` + 截图自查循环 + 最终 `HANDOFF.md` | `kimi-k3.2-flash` (s1) | **75** | `tsc`/`build` PASS；`playtest` **23/23 断言 PASS**（0 错误） |
| `games/game_03_frost_relay/` | **冰霜中继**：3D 雪夜工业港口潜行战术，集装箱掩体、四旋翼无人机与探照灯、EMP 瘫痪、关闭 3 座中继塔后登船撤离 | `session_01`（初始简短需求）→ `session_02` → `session_03` → `session_04`（3 轮简短反馈），共 **3/3 轮** | `PRD.md` + `HANDOFF.md` + `qa_screenshots/` + 源码 | `kimi-k3` (s1–s3) + `kimi-k3.2-flash` (s4) | **228**（70 + 60 + 21 + 77） | `tsc`/`build` PASS；`playtest` 全项 PASS（0 错误） |

## 4. 完整模型调用轨迹（409 次 HTTP/SSE）获取与校验

每个游戏的 `traces/` 目录内直接包含：
- `session_*_session_meta.json`（会话顺序、执行工具、上游模型、起止 UTC 时间、退出码、用户输入原文）
- `session_*_manifest.json`（逐次 HTTP 调用序号、状态码、模型名、token 用量、工具调用列表）
- `session_*_cli_output.json`（Claude Code 会话级汇总输出）
- `SHA256SUMS.txt`（原始 `.jsonl` 与 `.jsonl.gz` 双校验和）

由于含多轮截图读取的完整原始脱敏 JSONL 单个压缩后最大达 103.9 MB（超过 GitHub Git 单文件 100 MB 限制），全部 **8 份 100% 完整无删减的 `*.jsonl.gz` 报文** 托管在同仓库 **GitHub Release `v1.0.0`**（<https://github.com/CjhHa1/threejs-game-corpus-sample-25800/releases/tag/v1.0.0>），运行以下脚本可一键拉回并校验 SHA-256：

```bash
./scripts/download_traces.sh
python3 workflow/audit_corpus.py
```

## 5. 本地启动与复现

环境要求：Node.js `>= 20`（验证版本 `v22.23.2`）、npm、Python 3.9+（仅用于审计/抓包脚本）。

任选一款游戏进入目录即可安装并启动（100% 离线可运行）：

```bash
# 示例：启动第 2 款《湾岸漂移》
cd games/game_02_wangan_drift
npm install
npm run dev        # 开发模式启动
npm run build      # 生产构建 -> dist/
npm run preview    # 本地预览构建产物
npm run playtest   # 运行无头 Chromium 自动化试玩并输出 qa_screenshots/report.json
```

其余两款 `games/game_01_beacon_tide`、`games/game_03_frost_relay` 启动命令完全一致。

### 使用同一工作流复现新游戏生产

```bash
export UPSTREAM_BASE_URL="https://your-non-closed-model-gateway.example"
export MODEL_ENV="/path/to/your_api_key.env"
./capture/run_claude_session.sh <new_game_id> session_01 kimi-k3.2-flash workflow/prompts/<prompt.txt> 80
```

## 6. 目录结构

```text
├── README.md
├── LICENSE
├── docs/                          # GitHub Pages 静态试玩门户与三款预构建 dist/
├── games/
│   ├── game_01_beacon_tide/       # 完整源码、PRD、README、HANDOFF、dist、截图、Skills、轨迹元数据
│   ├── game_02_wangan_drift/
│   └── game_03_frost_relay/
├── skills/                        # 3 个共享可复用 Skills（同步内置于各游戏 .claude/skills/）
├── capture/                       # 透明 HTTP/SSE 抓包代理与隔离会话运行器
├── workflow/                      # CLAUDE.template.md、8 份实际用户输入 prompt、audit_corpus.py、audit_report.json
└── scripts/
    └── download_traces.sh         # 从 GitHub Release v1.0.0 一键下载全部 .jsonl.gz 并校验 SHA-256
```
