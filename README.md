# 光影志 —— 泥上偶然留指爪

> **本地优先的多模态可核验个人记忆系统（Lumina · V1.8）**
> **Local-first · Multimodal (Cloud/Edge ASR & VLM) · Companion Agent · Liquid-Glass Dual-Track Player · Zero-Knowledge Auth & MCP**

光影志是一个面向日常私人记录的本地优先图文/语音日记与可核验记忆系统：以浏览器 **IndexedDB `records` 仓库为唯一事实源**（配合 `sw.js` `lumina-shell-v2.0.0-20261209-v18b` 94 项离线应用壳 + PWA `manifest.webmanifest`，放行 `/vendor/`、`/models/` 与流式音频 `/assets/audio/suite-*.mp3`）；上线锦鲤池实景认证门户（强制邮箱 + `3+3` Resend Email OTP 注册与通用登录、一键 **「评审演示账号」** 与刷新即清空的 **严格内存态游客模式**）；集成服务端多模型专才路由（GLM 对话与核验 + SiliconFlow `FunAudioLLM/SenseVoiceSmall` 云端高速语音识别含本机 Whisper 无缝兜底 + 独立 `Qwen/Qwen3-VL-8B-Instruct` 视觉观察）；升级 **「池畔伴写 · 液态乐匣」** 双轨液态琉璃播放器（6 首团队原创录制纯乐按需流式播放 + 本地纯乐 IndexedDB 导入 + 细雨/溪水双路独立混音与 10 秒呼吸起伏）；并通过前后端协同检索与三重原文核验，明确区分**原文支持 / 明确冲突 / 无足够证据**，不替用户捏造记忆。

## 团队与文档入口

- **团队名称**：光影志
- **团队成员**：BlueBlueblues、ncuyuan、yeapower19
- **代码仓库**：https://github.com/BlueBlueblues/Lumina
- **系统技术文档**：[docs/光影志_Lumina_技术文档.md](docs/光影志_Lumina_技术文档.md) · [docs/光影志_Lumina_技术文档.pdf](docs/光影志_Lumina_技术文档.pdf)
- **作品介绍文档**：[docs/光影志_Lumina_作品介绍文档.pdf](docs/光影志_Lumina_作品介绍文档.pdf)
- **开源协议与素材署名台账**：[LICENSE](LICENSE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

---

## 一、架构原则与隐私边界

```text
浏览器（本地主工作区 · IndexedDB 唯一事实源 + manifest.webmanifest + sw.js v2.0.0）
  纸墨 & 全站统一 500/400 字重液态琉璃界面 · 12 关节脊柱运动学五花色动态锦鲤池
  锦鲤池实景认证门户（#authGate · 强制邮箱OTP注册 · 登录 · 评审演示账号 · 严格内存态游客浏览）
  云端 SenseVoice ASR 优先 + 本机 Whisper-Tiny VAD 无缝兜底 · 「拾光」三层个人记忆伴侣
  池畔伴写 · 液态乐匣（6 首团队纯乐按需流式 · 本地音频 IDB 导入 · 64点 FFT 频谱 · 细雨/溪水 10s 呼吸混音）
  零知识「光影通行证」（本地 PBKDF2 31 万轮 + HKDF 派生登录摘要与不可导出 AES-256-GCM 密钥）
  Vue 3 证据回忆工作台（端侧 BM25F + RRF / 浏览器端一键开启 24MB bge-small-zh ONNX · 透池白玉琉璃）
        │ HTTPS :443 ONLY（80 端口 /api/* 返回 426；/vendor/ 与 /models/ 30d immutable）
        ▼
Nginx（同域 HTTPS 反向代理 + 静态强缓存 + HSTS + Permissions-Policy: microphone=(self)）
        ▼
Fastify 5 + TypeScript（127.0.0.1:3000 · /api/health v1.8.0-20261209）
  ├── 多模型专才路由（GLM 对话/核验 · SiliconFlow SenseVoice ASR · Qwen3-VL 视觉 · Resend Email OTP）
  ├── 标准 MCP 服务接口（/api/mcp + GET/PUT /api/mcp/policy 策略落库强拦截）
  └── 通行证与增量云同步（email_otp_codes 防重放 · Vault E2EE & mcp_* 策略 · shiguang_cipher）──▶ PostgreSQL 16
```

| 数据类别 | 本地存储位置 | 临时经 AI 接口 | 进入云同步库 | 工程边界说明 |
| :--- | :--- | :-: | :-: | :--- |
| 原始照片 Blob / 256px 缩略图 / 离线模式语音 | IndexedDB `assets` / 浏览器内存 | 否 | **否** | 照片原图永不离开本机；切「离线模式」或断网时语音 100% 端侧转写，0 音频上传 |
| 1280px 视觉观察图 / 在线云语音 | 内存临时数据 | 是（仅在线主动触发） | **否** | 服务端无状态转发至专才 VLM/ASR，绝不落盘保留 |
| 日记正文、原话对话 (`original`)、多讲述者口述 | IndexedDB `records`（游客模式仅 RAM） | 按需发送 | 是（开启同步后） | 游客模式禁止写入 IndexedDB / `localStorage`；通行证开启 E2EE 后全字段以 `AES-256-GCM` 密文上传 |
| 「拾光」会话与长期偏好胶囊 | IndexedDB `lumina_shiguang_v1` | 仅伴侣提示注入 | 是（通行证密文） | **物理隔离于证据核验库**，拦截亲属调侃称呼提取，「清空」可一键彻底擦除；云端仅存 `LUMINA_E2EE_V1:` 密文 |
| 伴写本地导入纯乐音频 | IndexedDB `lumina_local_tracks_v1` | 否 | **否** | 用户自行导入的音频仅驻留本机浏览器 IndexedDB 与 Web Audio 图谱，永不上传服务器 |
| 有无照片标记 (`has_photo`) | IndexedDB | 否 | 是（布尔值） | 仅标记有无照片，不含像素数据 |

---

## 二、核心技术亮点与实测数据（V1.8）

1. **端侧双模混合召回（`recall-workspace/src/hybrid-search.ts` + `onnx-embedder.ts`）**：字段加权 BM25F（用户原话 `4.0` > 视觉观察 `1.8` > AI 正文 `0.8`）+ 96 维概念轴与子词哈希 RRF 融合，1,000 条高冲突近邻干扰库下原始自然语言仍达 **Hit@1 97.9% / Recall@6 100.0%**（`23.62 ms`）；在严苛 OOV 20 问测试中接入同源 24 MB int8 ONNX 模型（`Xenova/bge-small-zh-v1.5`），Recall@12 由 `10.0%` 跃升至 **90.0%**。
2. **三重防幻觉证据核验与事件主干锚定（`evidence-agent.ts` + `evidence-validation.ts` + `Workspace.vue`）**：
   - **实验 A（60 问固定线索统一分母隔离消融）**：完整三重核验（G4）黄金错误确证率 **0.0% (0/33)**、黄金错误冲突率 **0.0% (0/98)**、声明字段级非法引文率 **0.0% (0/100)**、零冲突严格拒答率 **100.0% (12/12)**，非黄金误报较 G3 再降 **63.6%**（11→4 条）。
   - **实验 B（60 问真·自然语言全链路端到端，零预设线索与搜索词）**：自主 Top-1 命中 **93.8% (45/48)**、跨记录冲突检出 **100.0% (10/10)**、严格字段级非法引文 **0.0% (0/173)**（拦截 **124 项**未过审断言）、严苛双零拒答率 **100.0% (12/12)**，均时 **4.14 s**（P95 **6.33 s**）。
3. **锦鲤池实景认证门户、多模型路由与全站琉璃统一（V1.8 + V1.8b）**：
   - **认证门户与多模路由**：点击封面进入 `416px` 浮层琉璃认证卡，注册环节前后端强制执行邮箱 + 6 位 Resend 验证码（`3+3` InputOTP）、支持邮箱/用户名通用登录、一键「评审演示账号」（18 条日记 + 3 张回忆卡 + `X-Lumina-Tier: passport`）与刷新即清空的内存态游客浏览；后端通过 `VISION_*`、`ASR_*` 与 `DEEPSEEK_*` 实现对话/视觉/语音三路专才解耦。
   - **V1.8b 视觉收口**：修复顶栏菜单 `#menuPassportState` 通行证状态竖排挤压问题为横向琉璃胶囊；回看工作台（`#evidenceWorkspace` / `#reviewChat` / `.er-saved-cards`）及全部交互按钮全面切换为透池白玉/夜池深靛琉璃质感，并统一全站至 `500`/`400` 清晰字重。
4. **「池畔伴写 · 液态乐匣」双轨液态琉璃播放器（`poolside-capsule.js` + `poolside-capsule.css`）**：
   - **极简胶囊 ↔ 3 页签液态浮卡**：默认折叠为含旋转玉色光球、4 柱实时频谱与快捷播放键的 42px 悬浮胶囊（经 `ResizeObserver` 同步 `--lumina-pc-pill-w` 与「拾光」徽章桌面端/移动端 10px 零重叠停靠）；展开切换「曲目 / 混音 / 静坐」3 页签卡片，随锦鲤池自动切换昼池白玉琉璃与暮雨夜池深靛琉璃。
   - **双轨独立引擎**：内置 6 首团队原创演奏录制与后期混音纯乐（`suite-01..06.mp3` 96kbps 无标签流式点播，不入离线外壳）并支持 IndexedDB 导入本机纯乐；同时提供独立 `细雨`（联动 `#koiScene[data-capsule-rain="on"]` 池面雨丝）与 `溪水` 双路交叉淡入白噪音、**10 秒余弦波自然呼吸起伏**、4 组声景预设与 3/5/10 分钟静坐渐弱收音计时。
5. **版权合规与全栈自动化测试**：`THIRD_PARTY_NOTICES.md` 已逐项登记全部开源组件、UI 参考（`shadcn-ui/ui`、`better-auth`、`cal.diy`、`supabase`、`DIYgod/APlayer`、`remvze/moodist`、`0kzh/glisse`、`bilalgursen/liquid-glass`）、Fonts、故宫集字题记、`assets/shiguang/*.webp`、`assets/audio/*.mp3` 与程序化动画致谢；自动化测试达 **后端 79 项（11 文件，含 `passport.test.ts` 8 项、`mcp.test.ts` 6 项、`shiguang-chat.test.ts` 4 项）+ 前端与回忆工作台 55 项（10 文件）= 21 个测试套件、134 项自动化测试全部通过**。

---

## 三、本地开发与评测复现

```bash
# 1. 后端迁移、测试与构建
cd backend && npm ci && npm run db:migrate && npm test && npm run build

# 2. 证据回忆工作台测试与构建（含真实 DOM 挂载冒烟检查）
cd ../recall-workspace && npm ci && npm test && npm run build

# 3. 复现检索、OOV ONNX 与端到端评测（实验 A/B 需配置 DEEPSEEK_API_KEY）
cd ../backend
npx tsx eval/run-retrieval-eval.ts   # 100/500/1000 近邻干扰 + 原始自然语言检索
npx tsx eval/run-oov-eval.ts         # 20 问严格 OOV ONNX (bge-small-zh-v1.5) 对照
npx tsx eval/run-eval.ts             # 实验 A：核验层五组统一分母隔离消融
npx tsx eval/run-e2e-nl-eval.ts      # 实验 B：真实自然语言全链路端到端评测
```
