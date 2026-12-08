# 光影志 —— 泥上偶然留指爪

> **本地优先的多模态可核验个人记忆系统（V1.5）**

**Local-first + Optional Vault-Level E2EE Sync + Verifiable Evidence Recall + Personal Memory Agent「拾光」**

光影志是一个面向日常私人记录的本地优先图文日记与可核验记忆系统：以浏览器 **IndexedDB `records` 仓库为唯一事实源**（配合 `sw.js` 离线应用壳支持首次加载后断网刷新继续本地记录）；原图永不进入云端同步库；在模糊回看环节，通过前后端协同的浏览器本地检索与三重原文核验，明确区分**原文支持 / 明确冲突 / 无足够证据**，不替用户捏造记忆。

## 团队与文档入口

- **团队名称**：光影志
- **团队成员**：BlueBlueblues、ncuyuan（taokenailong）、yeapower19
- **代码仓库**：https://github.com/BlueBlueblues/Lumina
- **系统技术文档**：[docs/光影志_Lumina_技术文档.md](docs/光影志_Lumina_技术文档.md) · [docs/光影志_Lumina_技术文档.pdf](docs/光影志_Lumina_技术文档.pdf)
- **开源协议与素材署名台账**：[LICENSE](LICENSE) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)

---

## 一、架构原则与隐私边界

```text
浏览器（本地主工作区 · IndexedDB 唯一事实源 + sw.js v1.7.1 88 项资源离线壳）
  原生纸墨界面 · 拾光智能体抽屉 (src/agent/) · 离线 Whisper VAD/Worker · Vue 3 回忆工作台 · Vault 级 E2EE
        │ HTTPS :443 ONLY（80 端口 /api/* 返回 426 拒绝明文）
        ▼
Nginx（同域 HTTPS 反向代理 + 静态强缓存 + HSTS）
        ▼
Fastify 5 + TypeScript（127.0.0.1:3000 · /api/health 可见发布版本）
  ├── AI 与证据编排服务（不落盘日记 · 抽取式流式成文 · 三重引用核验 · Soul/Rules 解耦）──▶ DeepSeek API
  └── 增量云同步服务（Vault 级 e2ee_enabled 强约束 · revision 乐观锁）──▶ PostgreSQL 16
```

| 数据类别 | 本地存储位置 | 临时经 AI 接口 | 进入云同步库 | 工程边界说明 |
| :--- | :--- | :-: | :-: | :--- |
| 原始照片 Blob / 256px 缩略图 | IndexedDB `assets` / `localStorage` 读缓存 | 否 | **否** | 照片原图永不进入云同步库 |
| 1280px 视觉观察压缩图 | 内存临时 DataURL | 是（仅开启观察时） | **否** | 拍照页前置告知；后端临时转发 DeepSeek，不落盘 |
| 日记正文、原话对话 (`original`)、多讲述者口述 (`oral:*`)、情绪 | IndexedDB `records`（唯一事实源）+ `localStorage` 兼容读缓存 | 仅回忆精读/整理时 | 是（开启同步后） | 开启 Vault 级 E2EE 后全字段以 `AES-256-GCM` 密文上传 |
| 有无照片标记 (`has_photo`) | IndexedDB | 否 | 是（布尔值） | 仅标记有无照片，不含像素数据 |

---

## 二、核心技术亮点与实测数据

1. **端侧混合召回 + 浏览器一键 ONNX 语义开关（`hybrid-search.ts` + `onnx-embedder.ts`）**：默认零模型跑字段加权 BM25F（用户原话 `4.0` > 视觉观察 `1.8` > AI 正文 `0.8`）+ 96 维概念轴/子词哈希 RRF 融合，并可在工作台一键启用浏览器端 `Xenova/bge-small-zh-v1.5` int8 ONNX 模型（OOV 20 问 Recall@12 从 10.0% 跃升至 **90.0%**）。在 **1,000 条含 900 条同人同地近邻干扰**的日记库上，使用**无预设词的原始自然语言自动分词**仍保持全量 **Hit@1 97.9% / Recall@6 100.0%**（均时 `23.6 ms` / P95 `25.9 ms`）。
2. **三重防幻觉证据核验与多讲述者家庭口述对勘（`evidence-agent.ts` + `evidence-validation.ts` + `Workspace.vue`）**：来源分级隔离（彻底屏蔽 `generated` / `image_model` 充当原文证据）+ 确定性规则核验（逐字子串、同子句否定、6 维反义词、跨年/上下半年/旬期时间推理、多位家人 `oral:<讲述者>` 独立对照）+ 二次零温独立上下文语义审批。
   - **实验 A（60 问固定线索统一分母隔离消融 + 跨模型对照）**：完整三重核验（G4）黄金错误确证率 **0.0% (0/33)**、黄金错误冲突率 **0.0% (0/98)**、声明字段级非法引文率 **0.0% (0/100)**、零冲突严格拒答率 **100.0% (12/12)**，非黄金误报较 G3 再降 **63.6%**（11→4 条）；配对 `G4-Cross`（`deepseek-v4-pro`）Macro-F1 降至 **66.5%** 且耗时增 **3.23×**。
   - **实验 B（60 问真·自然语言全链路端到端，直接调用生产接口，零预设线索与搜索词）**：自主 Top-1 命中 **93.8% (45/48)**、跨记录冲突/澄清检出 **100.0% (10/10)**、严格字段级非法引文 **0.0% (0/173)**、拒答题零误判 `matched` 与严苛双零拒答均达 **100.0% (12/12)**（`pruneUnanchoredContextualClaims` 事件主干锚定剪枝后拦截 **124 项**断言），均时 **4.14 s**（P95 **6.33 s**）。
3. **「拾光」端云协同个人记忆智能体（`src/agent/` + `shiguang-companion.js` + `shiguang-chat.service.ts`）**：
   - **Soul 与 Rules 物理拆分**：`shiguang.soul.md` 与 `shiguang.rules.md` 解耦加载并动态注入时段、池景天气、情绪与家庭口述上下文；硬约束 `rejectedCount > 0 → state: "stop"` 并过滤临床诊断标签。
   - **端侧 Russell 情绪轨迹 & 家庭记忆巡检**：4 组 30 天合成轨迹测试达到 **精确率 100%、召回率 100%、误报率 0%**（触发全程 0 次 API 请求）；30 天家庭记忆提醒打扰预算（24h 预算 + 7 天冷却 + 冲突优先）将主动弹窗由 450 次降至 **30 次（减少 93.3%）**，直连长辈大字追问卡与 7 态精修立绘抽屉。
4. **Vault 级零知识端到端加密（E2EE）与多模态体验升级**：基于 Web Crypto `PBKDF2`（310,000 次 + 每空间独立盐值 + 口令完整熵）+ 不可导出 `AES-256-GCM CryptoKey`；`sync_vaults.e2ee_enabled` 服务端强制校验（返回 `409 e2ee_required` 并清理历史明文快照），新设备错钥绝不推进拉取游标 `cursor`。语音端侧引入 `voice-vad.js`（双层静音自动停录与毫秒级静默快拒）与 `whisper.worker.js`（Web Worker 异步推理防卡顿），并配套 AI 情绪坐标推断（`/api/lumina/infer-mood`）、原文锚定记忆明信片（`/api/lumina/postcard/*`）、池畔白噪音伴写与 MCP 隐私自检面板。
5. **标准 MCP 服务**：基于 `@modelcontextprotocol/sdk` 提供 Stdio（`backend/src/mcp/server.ts`）与 `/api/mcp` 接入（暴露 `lumina_search_memories`、`lumina_get_memory`、`lumina_verify_claim` 并严守 E2EE 零知识隔离）。
6. **全栈自动化测试**：后端 `66` 项（10 个文件）+ 前端与回忆工作台 `53` 项（10 个文件）= **20 个测试套件、119 项自动化测试全部通过**。

---

## 三、本地开发与评测复现

```bash
# 1. 后端测试与构建
cd backend && npm ci && npm test && npm run build

# 2. 证据回忆工作台测试与构建（含真实 DOM 挂载冒烟检查）
cd ../recall-workspace && npm ci && npm test && npm run build

# 3. 校验离线壳资源清单
node ../frontend/tools/update-shell-cache.mjs --check

# 4. 复现检索与端到端评测（实验 A/B 需配置 DEEPSEEK_API_KEY）
cd ../backend
npx tsx eval/run-retrieval-eval.ts   # 100/500/1000 近邻干扰 + 原始自然语言检索
npx tsx eval/run-eval.ts             # 实验 A：核验层五组统一分母隔离消融
npx tsx eval/run-e2e-nl-eval.ts      # 实验 B：真实自然语言全链路端到端评测
npx tsx eval/run-oov-eval.ts          # 20 问 OOV 实测 (setLocalEmbedder + bge-small-zh ONNX)
npx tsx eval/run-cross-model-eval.ts  # G4 vs G4-Cross 跨模型复核对照
```
