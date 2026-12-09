# 光影志 Lumina · 本地优先的多模态可核验个人记忆系统（V1.5）

**Local-first + Multimodal + Companion Agent + Optional Vault-Level E2EE Sync + Server-Enforced MCP**

光影志是一个面向日常私人记录的本地优先图文/语音日记与可核验记忆系统：以浏览器 **IndexedDB `records` 仓库为唯一事实源**（配合 `sw.js` `lumina-shell-v1.8.0-20261209-stream-pwa` 89 项离线应用壳 + PWA `manifest.webmanifest`，放行 `/vendor/` 与 `/models/` 避免 WASM 误缓存）；原图永不进入云端同步库；在模糊回看环节，通过前后端协同的浏览器本地检索与三重原文核验，明确区分**原文支持 / 明确冲突 / 无足够证据**，不替用户捏造记忆。

## 团队与文档入口

- **团队名称**：光影志
- **团队成员**：BlueBlueblues、ncuyuan（taokenailong）、yeapower19
- **代码仓库**：https://github.com/BlueBlueblues/Lumina
- **系统技术文档**：[docs/光影志_Lumina_技术文档.md](docs/光影志_Lumina_技术文档.md) · [docs/光影志_Lumina_技术文档.pdf](docs/光影志_Lumina_技术文档.pdf)
- **作品介绍文档**：[docs/光影志_Lumina_作品介绍文档.pdf](docs/光影志_Lumina_作品介绍文档.pdf)
- **开源协议与素材署名台账**：[LICENSE](LICENSE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

---

## 一、架构原则与隐私边界

```text
浏览器（本地主工作区 · IndexedDB 唯一事实源 + manifest.webmanifest + sw.js v1.9.0）
  纸墨 & 液态琉璃统一界面 · 离线 Whisper-Tiny Web Worker + VAD · 「拾光」Muse 风格双视图伴侣（7 态 SSE 流式 + 记忆工坊）
  Vue 3 证据回忆工作台（端侧 BM25F + RRF / 浏览器端一键开启 24MB bge-small-zh ONNX）· Vault 级 E2EE
        │ HTTPS :443 ONLY（80 端口 /api/* 返回 426；/vendor/ 与 /models/ 30d immutable）
        ▼
Nginx（同域 HTTPS 反向代理 + 静态强缓存 + HSTS + Permissions-Policy: microphone=(self)）
        ▼
Fastify 5 + TypeScript（127.0.0.1:3000 · /api/health v1.5.0-20261209）
  ├── AI 与「拾光」编排层（Soul/Rules 解耦 · 抽取式与陪伴 SSE 流式 · 三重引用核验）──▶ DeepSeek API
  ├── 标准 MCP 服务接口（/api/mcp + GET/PUT /api/mcp/policy 策略落库强拦截）
  └── 增量云同步服务（Vault 级 e2ee_enabled & mcp_* 策略列 · revision 乐观锁）──▶ PostgreSQL 16
```

| 数据类别 | 本地存储位置 | 临时经 AI 接口 | 进入云同步库 | 工程边界说明 |
| :--- | :--- | :-: | :-: | :--- |
| 原始照片 Blob / 256px 缩略图 / 离线语音 | IndexedDB `assets` / 浏览器内存 | 否 | **否** | 照片原图与原始音频永不离开本机 |
| 1280px 视觉观察压缩图 | 内存临时 DataURL | 是（仅开启观察时） | **否** | 拍照页前置告知；后端临时转发 DeepSeek，不落盘 |
| 日记正文、原话对话 (`original`)、多讲述者口述 | IndexedDB `records`（唯一事实源） | 按需发送 | 是（开启同步后） | 开启 Vault 级 E2EE 后全字段以 `AES-256-GCM` 密文上传 |
| 有无照片标记 (`has_photo`) | IndexedDB | 否 | 是（布尔值） | 仅标记有无照片，不含像素数据 |

---

## 二、核心技术亮点与实测数据（V1.6）

1. **端侧双模混合召回（`recall-workspace/src/hybrid-search.ts` + `onnx-embedder.ts`）**：字段加权 BM25F（用户原话 `4.0` > 视觉观察 `1.8` > AI 正文 `0.8`）+ 96 维概念轴与子词哈希 RRF 融合，1,000 条高冲突近邻干扰库下原始自然语言仍达 **Hit@1 97.9% / Recall@6 100.0%**（`23.62 ms`）；在严苛 OOV 20 问测试中接入同源 24 MB int8 ONNX 模型（`Xenova/bge-small-zh-v1.5`），Recall@12 由 `10.0%` 跃升至 **90.0%**。
2. **三重防幻觉证据核验与事件主干锚定（`evidence-agent.ts` + `evidence-validation.ts` + `Workspace.vue`）**：
   - **实验 A（60 问固定线索统一分母隔离消融）**：完整三重核验（G4）黄金错误确证率 **0.0% (0/33)**、黄金错误冲突率 **0.0% (0/98)**、声明字段级非法引文率 **0.0% (0/100)**、零冲突严格拒答率 **100.0% (12/12)**，非黄金误报较 G3 再降 **63.6%**（11→4 条）。
   - **实验 B（60 问真·自然语言全链路端到端，零预设线索与搜索词）**：自主 Top-1 命中 **93.8% (45/48)**、跨记录冲突检出 **100.0% (10/10)**、严格字段级非法引文 **0.0% (0/173)**（拦截 **124 项**未过审断言）、严苛双零拒答率 **100.0% (12/12)**，均时 **4.14 s**（P95 **6.33 s**）。
3. **「拾光」Muse 风格双视图伴侣、四态池景同色与统一视觉系统**：解耦 `shiguang.soul.md` 与 `shiguang.rules.md`（新增 `/api/lumina/shiguang/chat/stream` 可随时中断的 SSE 增量流式响应与跨块临床词过滤），在抽屉内提供 **「陪伴对话 | 记忆工坊」双视图**（「记忆工坊」并发呈现情绪晴雨脉搏、家庭口述对勘台、FNV-1a 校验的可核验回忆卡墙与 0 照片/0 音频透明审计轨），随锦鲤池心情在 **暖杏晴光 / 青瓷平静 / 烟青微雨 / 靛蓝暮雨** 间 `480ms` 平滑过渡；全站统一自托管 `Lumina Serif / Lumina Sans` 字体排版与 `lumina-icons.js`（Lucide ISC 线性 SVG），升级 `whisper.worker.js` 单线程非代理 WASM + 多分片加权广播进度条消除冷加载卡顿，内置 18 条动态相对日期示例与 3 张预核验回忆卡。
4. **服务端持久化 MCP 策略强校验与 Vault E2EE**：`sync_vaults` 表持久化存储 `mcp_readonly_enabled / mcp_scope / mcp_exclude_demo` 并通过 `GET/PUT /api/mcp/policy` 与前端隐私面板实时同步落库，`/api/mcp` 网关强制拒绝关闭授权读取（403）或客户端请求头越权提权；同步层采用 Web Crypto `PBKDF2`（31 万次 + 独立盐值）+ 不可导出 `AES-256-GCM CryptoKey` 实现零知识端到端加密。
5. **版权合规与全栈自动化测试**：`THIRD_PARTY_NOTICES.md` 已完整登记全站字体、台北故宫宋拓《圣教序》故帖 000013、Lucide Icons（ISC）与开源组件、9 张 `assets/shiguang/*.webp` 与 2 份 `assets/audio/{rain,stream}.mp3`；自动化测试达 **后端 71 项（10 文件，含 `mcp.test.ts` 6 项、`shiguang-chat.test.ts` 4 项）+ 前端与回忆工作台 55 项（10 文件，含 `shiguang-agent.test.ts` 8 项）= 20 个测试套件、126 项自动化测试全部通过**。

---

## 三、本地开发与评测复现

```bash
# 1. 后端测试与构建
cd backend && npm ci && npm test && npm run build

# 2. 证据回忆工作台测试与构建（含真实 DOM 挂载冒烟检查）
cd ../recall-workspace && npm ci && npm test && npm run build

# 3. 复现检索、OOV ONNX 与端到端评测（实验 A/B 需配置 DEEPSEEK_API_KEY）
cd ../backend
npx tsx eval/run-retrieval-eval.ts   # 100/500/1000 近邻干扰 + 原始自然语言检索
npx tsx eval/run-oov-eval.ts         # 20 问严格 OOV ONNX (bge-small-zh-v1.5) 对照
npx tsx eval/run-eval.ts             # 实验 A：核验层五组统一分母隔离消融
npx tsx eval/run-e2e-nl-eval.ts      # 实验 B：真实自然语言全链路端到端评测
```
