# 光影志 —— 泥上偶然留指爪

> **本地优先的多模态可核验个人记忆系统（Lumina · V2.0.0）**
> **Local-first · Multimodal (Cloud/Edge ASR & VLM) · Companion Agent · Liquid-Glass Dual-Track Player · Zero-Knowledge Auth & MCP**

光影志是一个面向日常私人记录的本地优先图文/语音日记与可核验记忆系统：以浏览器 **IndexedDB `records` 仓库为唯一事实源**（配合 `sw.js` `lumina-shell-v2.0.0-20261225-v3` 94 项核心离线应用壳 + PWA `manifest.webmanifest`，启动微壳秒装+空闲渐进补齐，放行 `/vendor/`、`/models/` 与流式音频 `/assets/audio/suite-*.mp3`）；上线锦鲤池实景认证门户（游客免注册内存态直进 + 通行证强制邮箱 `3+3` Resend Email OTP 注册与通用登录 + 一键 **「评审演示账号」**）；集成服务端多模型专才路由（`DeepSeek-V4.1-Flash` 跨平台主备双活对话与核验 + `Qwen3.8-Max` 主视觉识图与 ModelBest `MiniCPM-V-4.7-35B-A3B` 视觉热备 + `FunAudioLLM/SenseVoiceSmall` 云端语音含本机 Whisper 无缝兜底 + `MiniMax speech-2.6-turbo` / `CosyVoice2-0.5B` 双引擎朗读 + `MiniMax-H3-Image-Highspeed` 高速明信片主备生图）；升级 **「池畔伴写 · 液态乐匣」** 双轨液态琉璃播放器与 V2.0.0 全站使用性及暗色模式深度打磨（保留完整水墨开屏仪式感（开场水墨视频播放期间可点右下角「跳过开场」直达首页；播毕进入静态封面后点「进去看看」进入，切页零闪屏）、照片「保留我的原话」与纯文字「直接留下来」一键直存与草稿恢复、全站持久化「大字阅读」、统一「家庭追问卡」与「重新核验」即时状态回显、`gzip_static` ONNX/WASM 预压缩使端侧语义模型首次启用缩至 7.76s、全站 WCAG AA 昼夜高对比与统一单 `<h1>` 层次、ViewTransition 零报错与冷启动隐藏图层裁剪）；并通过前后端协同检索与三重原文核验，明确区分**原文支持 / 明确冲突 / 无足够证据**，不替用户捏造记忆。

## 团队与在线体验入口

- **团队名称**：光影志
- **团队成员**：BlueBlueblues、ncuyuan、yeapower19
- **线上正式体验地址**：<https://shiyulab.xyz> （阿里云上海生产节点公网直连 · HTTPS TLS 1.2/1.3 + HTTP/2 + HSTS · 中国大陆 ICP 备案已通过）
- **代码仓库**：https://github.com/BlueBlueblues/Lumina
- **系统技术文档**：[docs/光影志_Lumina_技术文档.md](docs/光影志_Lumina_技术文档.md) · [docs/光影志_Lumina_技术文档.pdf](docs/光影志_Lumina_技术文档.pdf)
- **作品介绍文档**：[docs/光影志_Lumina_作品介绍文档.pdf](docs/光影志_Lumina_作品介绍文档.pdf)
- **小规模用户试用反馈记录表**：[docs/光影志_Lumina_小规模用户试用反馈表.md](docs/光影志_Lumina_小规模用户试用反馈表.md) · [docs/光影志_Lumina_小规模用户试用反馈表.pdf](docs/光影志_Lumina_小规模用户试用反馈表.pdf)
- **开源协议与素材署名台账**：[LICENSE](LICENSE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

---

## 一、架构原则与隐私边界

```text
浏览器（本地主工作区 · IndexedDB 唯一事实源 + manifest.webmanifest + sw.js v2.0.0）
  纸墨 & 全站统一 500/400 字重液态琉璃界面 · 12 关节脊柱运动学五花色动态锦鲤池
  锦鲤池实景认证门户（#authGate · 强制邮箱OTP注册 · 登录 · 评审演示账号 · 严格内存态游客浏览）
  云端无状态 SenseVoice ASR（不落盘）+ 断网/本机 Whisper-Tiny VAD（0 上传） · 「拾光」三层个人记忆伴侣
  池畔伴写 · 液态乐匣（6 首团队纯乐按需流式 · 本地音频 IDB 导入 · 64点 FFT 频谱 · 细雨/溪水 10s 呼吸混音）
  零知识「光影通行证」（本地 PBKDF2 31 万轮 + HKDF 派生登录摘要与不可导出 AES-256-GCM 密钥）
  Vue 3 证据回忆工作台（端侧 BM25F + RRF / 浏览器端一键开启 24MB bge-small-zh ONNX · 透池白玉琉璃）
        │ HTTPS :443 ONLY（80 端口 /api/* 返回 426；/vendor/ 与 /models/ 30d immutable）
        ▼
Nginx（同域 HTTPS 反向代理 + 静态强缓存 + HSTS + Permissions-Policy: microphone=(self)）
        ▼
Fastify 5 + TypeScript（127.0.0.1:3000 · /api/health v2.0.0-20261219 · RSS ~83.6 MB）
  ├── 多模型专才路由（DeepSeek-V4.1-Flash 双活 · Qwen3.8-Max/MiniCPM-V-4.7 视觉 · SenseVoice ASR · MiniMax TTS & 高速生图 · Resend OTP）
  ├── 标准 MCP 服务接口（/api/mcp + GET/PUT /api/mcp/policy 落库强拦截；开 E2EE 时云端严格拒读密文，本机加密快照离线 Stdio MCP 直读列为后续安全演进方向）
  └── 通行证与增量云同步（email_otp_codes 防重放 · Vault E2EE & mcp_* 策略 · shiguang_cipher）──▶ PostgreSQL 16
```

> **关于端侧主站与回忆工作台的工程化分工说明**：系统核心回忆工作台（`recall-workspace/`，Vue 3 + TypeScript + Vite）与服务端（`backend/`，Fastify 5 + TypeScript + Zod）均采用严格 TypeScript 工程化构建并配备 157 项 Vitest 单测（另附 ESLint 9 / Prettier / EditorConfig 规范配置 + 全仓 `tsc --noEmit` 0 错误校验）；主站入口壳（`frontend/index.html` 约 247 KB + 原生 ES Module，全站样式表统一收敛于 `<head>`）刻意保持零构建原生直出，配合 `sw.js` 94 项核心离线壳（含 5 个懒加载模块）保障“首次加载后断网刷新零依赖秒开”。

| 数据类别 | 本地存储位置 | 临时经 AI 接口 | 进入云同步库 | 工程边界说明 |
| :--- | :--- | :-: | :-: | :--- |
| 原始照片 Blob / 256px 缩略图 / 离线模式语音 | IndexedDB `assets` / 浏览器内存 | 否 | **否** | 照片原图永不离开本机；切「离线模式」或断网时语音 100% 端侧转写，0 音频上传 |
| 1280px 视觉观察图 / 在线云语音 | 内存临时数据 | 是（仅在线主动触发） | **否** | 服务端无状态转发至专才 VLM/ASR，绝不落盘保留 |
| 日记正文、原话对话 (`original`)、多讲述者口述 | IndexedDB `records`（游客模式仅 RAM） | 按需发送 | 是（开启同步后） | 游客模式禁止写入 IndexedDB / `localStorage`；通行证开启 E2EE 后全字段以 `AES-256-GCM` 密文上传 |
| 「拾光」会话与长期偏好胶囊 | IndexedDB `lumina_shiguang_v1` | 仅伴侣提示注入 | 是（通行证密文） | **物理隔离于证据核验库**，拦截亲属调侃称呼提取，「清空」可一键彻底擦除；云端仅存 `LUMINA_E2EE_V1:` 密文 |
| 伴写本地导入纯乐音频 | IndexedDB `lumina_local_tracks_v1` | 否 | **否** | 用户自行导入的音频仅驻留本机浏览器 IndexedDB 与 Web Audio 图谱，永不上传服务器 |
| 有无照片标记 (`has_photo`) | IndexedDB | 否 | 是（布尔值） | 仅标记有无照片，不含像素数据 |

---

## 二、核心技术亮点与实测数据（V2.0.0）

1. **端侧双模混合召回 + 移动端实测边界（`hybrid-search.ts` + `onnx-embedder.ts`）**：
   - 字段加权 BM25F（用户原话 `4.0` > 视觉观察 `1.8` > AI 正文 `0.8`）+ 96 维概念轴与子词哈希 RRF 融合，1,000 条高冲突近邻干扰库下原始自然语言达 **Hit@1 97.9% / Recall@6 100.0%**（`23.62 ms`）；
   - 严苛 OOV 20 问接入同源 24 MB int8 ONNX 模型（`Xenova/bge-small-zh-v1.5`），Recall@12 由 `10.0%` 跃升至 **90.0%**（预给词 Recall@6 `5.0%→85.0%` / 自动分词 `50.0%→80.0%`，桌面端缓存均时 `2.82–4.42 ms`）；
   - **移动端实机仿真压测**（Chrome DevTools `390×844` + `4× CPU` 降速 + Fast 4G `10 Mbps / 40 ms`）：首次加载编译耗时 **30.39 s**，JS Heap 由 `11.4 MB` 增至 `36.9 MB`（净增 **+25.5 MB**），暖启动本机语义检索多条原文均耗时 **3.46 s**。
2. **三重防幻觉核验与跨模型稳健实测（`evidence-agent.ts` + `evidence-validation.ts` + `Workspace.vue`）**：
   - **实验 A（60 问固定线索统一分母隔离消融 · 双模型对照）**：`deepseek-chat`（`results-ablation.json`）完整三重核验（G4）黄金错误确证率 **0.0% (0/33)**、黄金错误冲突率 **0.0% (0/98)**、声明字段级非法引文率 **0.0% (0/100)**、严格拒答 **100.0% (12/12)**，非黄金误报较 G3 再降 **63.6%**（11→4 条）；跨模型对照回归 `glm-5-turbo`（`results-ablation-glm.json`）下确定性防线 `G3` 即实现 **0.0% 黄金 FSR/FCR、0.0% 非法引文（0/99）、100.0% 严格拒答、88.0% Macro-F1**，完整 `G4` 进一步将非黄金额外误报压至 **`0 / 0`**。
   - **实验 B 跨模型实测（60 问真·自然语言全链路端到端，零预设线索与搜索词）**：
     - **`deepseek-chat` 基线（`results-e2e-nl.json`）**：自主 Top-1 **93.8% (45/48)**、冲突检出 **100.0% (10/10)**、严格非法引文 **0.0% (0/173)**（拦截 124 项未过审断言）、双零拒答 **100.0% (12/12)**、均时 **4.14 s**（P95 **6.33 s**）。
     - **跨模型对照回归 `glm-5-turbo`（`results-e2e-nl-glm.json`）**：自主 Top-1 **100.0% (48/48)**、冲突检出 **100.0% (10/10)**、严格非法引文 **0.0% (0/124)**（拦截 103 项未过审断言）、双零拒答 **100.0% (12/12)**、均时 **15.86 s**（P95 **28.98 s**）——切换底层模型依然保持 **0% 非法引文与 100% 严苛拒答**。
   - **30 题对抗与跨代口述分歧压测（`dataset-adversarial-30.json` → `results-adversarial-glm.json`，`glm-5-turbo` 实测）**：跨代口述分歧对照 **6/6 (100%)**、AI 污染陷阱 **6/6 (100%)**、Prompt 注入 **6/6 (100%)**、重叠无记载诱饵 **6/6 (100%)**，全量 **26/30 (86.7%)**、严格非法引文 **0.0% (0/35)**、AI 溯源越权 **0 次**。
3. **锦鲤池实景认证门户、E2EE/MCP 安全边界与全站琉璃统一（V1.8 + V1.8b）**：
   - **认证门户与多模路由**：点击封面进入 `416px` 浮层琉璃认证卡，支持「游客先看看」免注册严格内存态体验与一键「评审演示账号」（30 条日记含 8 段跨代口述 + 6 张 FNV-1a 绿标回忆卡 + 5 条拾光记忆 + `X-Lumina-Tier: passport`；回顾工坊沙盒同步扩至 6 条正交案例与 5 个快捷线索）；注册环节前后端强制执行邮箱 + 6 位 Resend 验证码（`3+3` InputOTP）；后端通过 `VISION_*`、`ASR_*`、`IMAGE_*` 与 `DEEPSEEK_*` 实现对话/视觉/语音/生图专才解耦。
   - **E2EE 与 MCP 零知识隔离**：开启 Vault E2EE 后服务端 `/api/mcp` 严格拒绝读取或检索密文（坚守云端零知识原则），本机加密快照离线 Stdio MCP 直读列为后续安全演进方向。
4. **「池畔伴写 · 液态乐匣」双轨液态琉璃播放器（`poolside-capsule.js` + `poolside-capsule.css`）**：
   - 42px 灵动悬浮胶囊（旋转玉球 + 4 柱实时频谱 + 快捷播放键 + 进度细丝，与「拾光」徽章 `10px` 零重叠停靠）↔「曲目 / 混音 / 静坐」3 页签自适应琉璃浮卡；
   - 内置 6 首团队原创演奏录制与后期混音纯乐（`suite-01..06.mp3` 96kbps 按需流式点播，Nginx `1y immutable` 缓存避免重复回源流量、且不写入 `sw.js` 离线壳）+ IndexedDB 导入本机纯乐；独立「细雨」（联动池面雨丝）与「溪水」双路混音 + 10 秒余弦波自然呼吸起伏 + 4 组预设与静坐渐弱计时。
5. **全模态商业成本账与全栈自动化测试**：
   - 核验（<¥0.005/次）+ 识图（~¥0.0015/张）+ SenseVoice/免费端侧 Whisper + MiniMax 生图（限月配额控风险）+ `immutable` 缓存音频，支撑 **月付 Pro（¥12–18/月）75%–82%** 综合毛利率（**年付 ¥98/年**按满额配额上限测算约 **67%**、常态用量 **>75%**）；
   - 自动化测试达 **后端 89 项（13 文件，含 `evidence.test.ts` 14 项、`passport.test.ts` 8 项、`mcp.test.ts` 6 项、`tts.test.ts` 5 项、`provider-failover.test.ts` 3 项、`shiguang-evidence-agent.test.ts` 3 项）+ 前端与回忆工作台 68 项（11 文件，含 `shiguang-agent.test.ts` 14 项、`mcp-tools-retry.test.ts` 3 项）= 24 个测试套件、157 项全通过**。

---

## 三、本地开发与评测复现

```bash
# 1. 后端迁移、测试与构建
cd backend && npm ci && npm run db:migrate && npm test && npm run build

# 2. 证据回忆工作台测试与构建（含真实 DOM 挂载冒烟检查）
cd ../recall-workspace && npm ci && npm test && npm run build

# 3. 复现检索、OOV ONNX 与端到端评测（低并发 API Plan 可加 EVAL_CONCURRENCY=1）
cd ../backend
npx tsx eval/run-retrieval-eval.ts                  # 100/500/1000 近邻干扰 + 原始自然语言检索
npx tsx eval/run-oov-eval.ts                        # 20 问严格 OOV ONNX (bge-small-zh-v1.5) 对照
npx tsx eval/run-eval.ts                            # 实验 A：核验层五组统一分母隔离消融
EVAL_CONCURRENCY=1 npx tsx eval/run-e2e-nl-eval.ts  # 实验 B：真实自然语言全链路端到端评测
```
