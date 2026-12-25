# Third-Party Notices & Asset Provenance Ledger

光影志（Lumina）遵循对应开源许可证与数字典藏署名规范，对项目使用的全部第三方开源软件、字体、书法集字及媒体素材逐类登记如下。

---

## 一、核心开源软件依赖

| 组件 | 许可证 | 项目地址 |
| :--- | :--- | :--- |
| **Vue 3** | MIT License | https://github.com/vuejs/core |
| **Vite** | MIT License | https://github.com/vitejs/vite |
| **Fastify / `@fastify/cors` / `@fastify/helmet`** | MIT License | https://github.com/fastify/fastify |
| **TypeScript** | Apache-2.0 License | https://github.com/microsoft/TypeScript |
| **Zod** | MIT License | https://github.com/colinhacks/zod |
| **OpenAI Node SDK (`openai`)** | Apache-2.0 License | https://github.com/openai/openai-node |
| **node-postgres (`pg`)** | MIT License | https://github.com/brianc/node-postgres |
| **Vitest / happy-dom / fake-indexeddb** | MIT / Apache-2.0 | https://github.com/vitest-dev/vitest |
| **shuding/liquid-glass** (SVG SDF 折射引擎) | MIT License | https://github.com/shuding/liquid-glass |
| **ba-click-fx (`v1.3.15`)** | MIT License | https://github.com/CialloKing/ba-click-fx |
| **Model Context Protocol TypeScript SDK (`@modelcontextprotocol/sdk`)** | MIT License | https://github.com/modelcontextprotocol/typescript-sdk |
| **Transformers.js (`@huggingface/transformers`)** | Apache-2.0 License | https://github.com/huggingface/transformers.js |
| **OpenAI Whisper (`Xenova/whisper-tiny` int8 ONNX)** | MIT License | https://github.com/openai/whisper |

---

## 二、封面书法集字与字体授权（逐文件台账）

### 1. 封面题记「光影志」书法集字（`frontend/assets/lumina-title-wxz.png`）
- **文献与字例出处**：采用唐咸亨三年（672 年）弘福寺僧怀仁集东晋王羲之行书刻石《大唐三藏圣教序》（附唐高宗《述三藏圣教序记》）**宋代拓本**字形进行等比微错位横排集字（并非直接采集自王羲之亲笔墨迹）：
  - 「光」：出自《大唐三藏圣教序》「不镜三千之光」（宋拓本第 4 页）；
  - 「影」：出自《大唐三藏圣教序》「及乎晦影归真」（宋拓本第 4 页）；
  - 「志」：出自唐高宗《述三藏圣教序记》「立志夷简」（宋拓本第 17 页）。
- **典藏机构与授权署名**：底本藏品为**国立故宫博物院（台北）**所藏《宋拓聖教序 冊》（藏品编号：**故帖 000013**）；数字档案取自 Wikimedia Commons（`File:NPM-故帖000013 宋拓聖教序 冊.pdf`，Public Domain），并遵照国立故宫博物院数字典藏 Open Data 中阶图像之 **CC BY 4.0（姓名标示）** 规范保留机构、藏品编号与版本署名。
- **处理记录**：原拓裁切后按亮度平滑提取暖墨 `#302C28` 透明通道，保持原帖结体与等比缩放，未做拉伸或人工滤镜。
- **商业字体清理声明**：早期原型用于封面测试的华文行楷子集（`d06c01839cd54383ada8.ttf` / `Lumina Brush`）已从代码、样式与仓库中彻底删除。

### 2. Web 字体子集

| 文件路径 | 字体名称 | 许可协议 | 说明 |
| :--- | :--- | :--- | :--- |
| `frontend/assets/463668fb3f3a37bb3b62.woff2` | Noto Serif SC（思源宋体） | SIL Open Font License 1.1 (OFL-1.1) | 免费开源可商用，按常用汉字裁剪为 WOFF2 子集 |
| `frontend/assets/ff46c740a4c47bc68f67.woff2` | HarmonyOS Sans SC（Regular） | Huawei HarmonyOS Sans License | 遵循华为官方免费商用授权条款，WOFF2 子集 |
| `frontend/assets/cbf0af60ec2aac815742.woff2` | HarmonyOS Sans SC（Medium） | Huawei HarmonyOS Sans License | 同上 |
| `frontend/assets/a7effa131fc518543e70.woff2` | HarmonyOS Sans SC（Bold） | Huawei HarmonyOS Sans License | 同上 |

---

## 三、内置示例图片与视觉素材逐文件说明

> **许可口径说明**：Shopify Burst 图库同时包含 **CC0 1.0 Public Domain Dedication** 与 **Shopify Burst License** 两类免费许可（均允许非独占免费用于展示与再创作，但并非全部作品都等同于“无版权”）。下列演示示例图均仅用于首次打开零数据状态下的界面展示，已转为 WebP 压缩。

| 资产类别 | 仓库文件清单（均位于 `frontend/assets/`） | 来源与许可口径 | 修改与用途 |
| :--- | :--- | :--- | :--- |
| **内置写实示例配图（13 张）** | `030c294fa7e4c01e802b.webp`、`03bf75e8a2267d34a8d7.webp`、`0d1db6a8fd280b056132.webp`、`53f3f9e55cabbf934b31.webp`、`5acf780c5578c42d9387.webp`、`689a0666f6c00de6196f.webp`、`79fc4db679646f01a963.webp`、`7bef08ba87cccbd178b9.webp`、`a7d52a4d14ced8f2ead3.webp`、`b3fe7229da6c321a34fd.webp`、`b4a0c67a9362bd04b896.webp`、`c6a424236bf4db98f308.webp`、`ec42be1768c34558e0b2.webp` | Shopify Burst（CC0 / Burst License，免费商用与演示许可；原始逐条链接未在早期构建包中保留，建议正式公开发行前替换为团队自拍实景） | 裁剪并转码为 WebP 缩略图，供无数据冷启动示例卡片展示 |
| **全局纸纹噪点（1 张）** | `5a83788d65e52b2e2416.png` | 项目自生成程序化 256×256 纸纹贴图（MIT） | 用于页面纸墨材质纹理平铺 |
| **界面视差背景与窗框层（8 张）** | 场景与深度图：`2bfacad019b0f4b46ea4.webp` / `01a1e93f93044eb83edf.webp`、`61c3b278b906b3758b09.webp` / `4c08446ae4f1b7a88cd6.webp`、`2f1ba213bd48c9aac4e7.webp` / `b52695080b41c10c8881.webp`；窗框前景/外景：`464c8a864a86fa70cb0c.webp`、`3c26bfe7493d2e6d8d36.webp` | 团队为本项目界面定制制作并生成对应深度图，转码为 WebP | 仅作记录/回看/档案页轻量视差氛围背景 |
| **水池氛围主题背景层（3 张）** | `0311bec7df5d5eae1450.webp`（底层）、`fe37fcb84dfebc2fa3a7.webp`（前景层）、`52072ecacfb54f79a84e.webp`（水面层） | 仅作竞赛原型演示主题的静态氛围图层；系统已实现主题资源与核心逻辑解耦，正式发行时可按需替换主题资源包 | 分离前/后/水面三层 WebP 用于水波交互 |
| **「拾光」个人记忆智能体 7 态立绘与头像（9 张）** | `shiguang/shiguang-calm.webp`、`shiguang/shiguang-care.webp`、`shiguang/shiguang-listen.webp`、`shiguang/shiguang-think.webp`、`shiguang/shiguang-verified.webp`、`shiguang/shiguang-stop.webp`、`shiguang/shiguang-offline.webp`、`shiguang/shiguang-badge-128.webp`、`shiguang/shiguang-badge-256.webp` | 团队原创角色设定，由 AI 辅助生成后经团队手工去底抠图、修边与 WebP 压缩（本项目专属原创演示角色资产，未盗用任何第三方商业/二游 IP） | 「拾光」7 状态立绘联动与底栏圆形悬浮徽章 |
| **池畔伴写环境白噪音（2 段）** | `audio/rain.mp3`（细雨）、`audio/stream.mp3`（溪水） | 竞赛原型演示用免版税环境音效（系统已内置 Web Audio 粉红噪声程序化合成兜底，正式商业发行前可无痛替换自有实录音源） | 池畔伴写液态乐匣双路独立混音与 10 秒呼吸起伏 |
| **池畔伴写纯音乐曲库（6 首）** | `audio/suite-01.mp3`（池畔暮雪）、`audio/suite-02.mp3`（松风清音）、`audio/suite-03.mp3`（竹影微澜）、`audio/suite-04.mp3`（晚亭清弦）、`audio/suite-05.mp3`（旧时光年）、`audio/suite-06.mp3`（暮雨回响） | 团队原创演奏录制与后期合成混音纯乐资产（96kbps 立体声无标签重编码，随页面按需 HTTP Range 流式点播，不写入离线外壳预缓存；本地另支持 IndexedDB 导入用户自有音频） | 「池畔伴写 · 液态乐匣」默认伴写纯乐列表 |
| **封面静帧与开场过渡视频（2 个）** | `633ec9112ae35c051bd7.jpg`、`6fb21e6599e1124abc38.mp4` | AI 辅助生成的秋日巷口黄昏过场素材（仅作参赛演示开场氛围，非核心算法组件；如公开商业分发应按规范保留生成标识或替换为实拍空镜） | 封面开场 3 秒过场与落定静帧 |

### 5. UI Linear Icons — Lucide Geometry
- **Source**: Lucide Icons (`https://lucide.dev` / `lucide-icons/lucide`, inline SVG paths in `frontend/src/lumina-icons.js`, `frontend/src/poolside-capsule.js`, `frontend/index.html`, and `recall-workspace/src/Workspace.vue`)
- **License**: ISC License (MIT-equivalent; attribution retained in repository notices)
- **Usage**: Unified 1.85px-stroke monochrome linear icons across mood bar, poolside soundscape capsule, voice dictation controls, Shiguang companion & workshop cards, and evidence recall actions.

### 6. Procedural Koi Spine & Agent Memory Patterns
- **Koi Spine & Fin Kinematics**: `argonautcode/animal-proc-anim` (MIT License, 12-joint angle-constrained spine resolution) and `LingDong-/fishdraw` (MIT License, curved fin-ray shading), adapted in `frontend/src/koi_interactive.js`.
- **Personal Agent Memory & Quiet Action UX**: `LibreChat-AI/LibreChat` (MIT License, borderless editable memory rows and hover/intent-gated actions), `mem0ai/mem0` (Apache-2.0 License, atomic user-fact memory extraction discipline), and `excalidraw/excalidraw` (MIT License, client-side Web Crypto zero-knowledge sync design), adapted in `frontend/src/storage/shiguang-store.js`, `frontend/src/shiguang-companion.js`, and `frontend/src/sync/passport.js`.
### 7. Auth Gate UI Patterns & Cloud Multi-Model Inference Routing (V1.8)
- **Pond-Backed Auth Card & OTP Slot Geometry**:
  - `shadcn-ui/ui` InputOTP `3 + 3` slot spacing (`MIT License`, https://github.com/shadcn-ui/ui)
  - `better-auth/better-auth` segmented login/register pill styling (`MIT License`, https://github.com/better-auth/better-auth)
  - `calcom/cal.diy` inline password visibility eye toggle SVG (`MIT License`, https://github.com/calcom/cal.diy)
  - `supabase/supabase` quiet editorial auth hierarchy (`Apache-2.0 License`, https://github.com/supabase/supabase)
  - Adapted directly into `frontend/src/sync/passport-ui.js`.
- **Server-Proxied Cloud Multi-Model Specialist Routing (V2.0.0)**:
  - Chat & Triple-Verification Agent: SiliconFlow `deepseek-ai/DeepSeek-V4.1-Flash` primary + Ant Digital MaaS `deepseek-v4.1-flash-1214` hot-standby fallback (OpenAI-compatible server-side routing).
  - Multimodal Photo Observation (`POST /api/lumina/observe`): Ant Digital MaaS `qwen3.8-max` primary + ModelBest `MiniCPM-V-4.7-35B-A3B` fallback via configurable server-side `VISION_*` routing.
  - Speech Recognition (`POST /api/lumina/asr/transcribe`): `FunAudioLLM/SenseVoiceSmall` stateless cloud transcription (not stored on disk), with automatic client fallback to local `Xenova/whisper-tiny` Web Worker (`0` audio upload when offline or in local-only mode).
  - Text-to-Speech (`POST /api/lumina/tts`): MiniMax `speech-2.6-turbo` primary + SiliconFlow `FunAudioLLM/CosyVoice2-0.5B` fallback.
  - Privacy-Redacted Watercolor Postcard (`POST /api/lumina/postcard`): Ant Digital MaaS `minimax-h3-image-highspeed` primary + official MiniMax `MiniMax-H3-Image` fallback.

### 8. Liquid-Glass Dual-Track Music & Ambient Player Patterns (V1.8b)
- **Floating Capsule, Dual-Track Mixer & Liquid-Glass Morphology**:
  - `DIYgod/APlayer` floating mini-capsule & compact drawer controls (`MIT License`, https://github.com/DIYgod/APlayer)
  - `remvze/moodist` multi-channel ambient mixer, 250ms transition fades, and 10s cosine breathing oscillation (`MIT License`, https://github.com/remvze/moodist)
  - `0kzh/glisse` three-tier translucent glass tokens, directional rim highlights, and dark-mode specular attenuation (`MIT License`, https://github.com/0kzh/glisse)
  - `bilalgursen/liquid-glass` popover morphing & expanding range lens slider (`MIT License`, https://github.com/bilalgursen/liquid-glass)
  - `XiangZi7/MiraiPlayer` bottom progress spectrum micro-bars & `fraustiz/LiquidMusic` 999px capsule safe-padding / `prefers-reduced-transparency` pattern references
  - Implemented cleanly in vanilla JS + Web Audio (`frontend/src/poolside-capsule.js` & `frontend/src/poolside-capsule.css`).
