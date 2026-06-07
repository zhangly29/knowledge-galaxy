# Knowledge Galaxy 可落地设计规格

> 日期：2026-06-07
> 状态：已确认方向，进入书面规格评审
> 参考：`DESIGN.md` 作为愿景稿保留；本文档作为后续实现依据。

## 1. 目标与边界

Knowledge Galaxy 是一个本地运行的 Java 学习应用，不是普通知识图谱 demo，也不是 Codex 外部同步面板。项目启动后，后续学习、回答、反馈、进度写入都在 UI 内完成。

核心目标：

- 把 `java-mastery` 的 Arc、Milestone、Concept Pool 和三层教学流程可视化、交互化、动态化。
- 用户从 3D 知识星系任意概念进入 Learn session。
- 本地 Agent Runtime 执行 `java-mastery` 教学规则，调用用户提供的第三方 API Key。
- 学习状态落在本地 workspace 文件中，前端只消费 runtime 生成的结构化 snapshot。

硬边界：

- 第一版只做本地应用，不做部署、多账号、云同步。
- 第一版只验收 4K 桌面视口，不做移动端。
- 第一版 MVP 只闭环 Learn 流程：Arc → Concept → Mechanism / Design / Engineering → session closeout。
- Review、Drill、Verify、Audit full gate 先作为数据模型和扩展点，不进入第一版闭环。
- 前端不得直接持有或调用 API Key。

## 2. 外部调研结论

### 2.1 前端主框架

主线选择：React 19 + Vite 8 + TypeScript + React Three Fiber 9。

依据：

- React Three Fiber 官方说明中，Fiber 8 对应 React 18，Fiber 9 对应 React 19；新项目不应沿用 `DESIGN.md` 中的 React 18 / R3F 8 组合。参考：https://r3f.docs.pmnd.rs/getting-started/introduction
- Vite 是当前 React SPA 的轻量构建主线。参考：https://vite.dev/guide/
- Tailwind 4 官方 Vite 插件适合直接接入 Vite 项目。参考：https://tailwindcss.com/docs/installation/using-vite
- shadcn/ui 的 Vite 安装路径适合拥有组件源码并按需引入。参考：https://ui.shadcn.com/docs/installation/vite

2026-06-07 通过 `npm view` 验证的当前版本：

| 包 | 当前版本 |
|---|---:|
| `react` / `react-dom` | 19.2.7 |
| `vite` | 8.0.16 |
| `@vitejs/plugin-react` | 6.0.2 |
| `@react-three/fiber` | 9.6.1 |
| `@react-three/drei` | 10.7.7 |
| `three` | 0.184.0 |
| `zustand` | 5.0.14 |
| `tailwindcss` / `@tailwindcss/vite` | 4.3.0 |
| `shadcn` | 4.10.0 |
| `lucide-react` | 1.17.0 |
| `@playwright/test` | 1.60.0 |

### 2.2 图谱/3D 上位替代评估

未发现比 R3F 更适合作为主架构的上位替代，但存在可作为子视图或后续增强的图谱工具。

| 工具 | GitHub 状态（2026-06-07） | 结论 |
|---|---:|---|
| `pmndrs/react-three-fiber` | 31k stars，活跃 | 主架构。保留 Three.js 场景控制权，适合沉浸式学习界面。 |
| `vasturiano/3d-force-graph` | 6.1k stars，活跃 | 快速 3D force graph，但会牺牲场景和 UI 编排控制，不作为主架构。 |
| `vasturiano/react-force-graph` | 3.1k stars，活跃 | 图谱组件很好，但不适合承载完整教学工作台。 |
| `cosmosgl/graph` | 1.1k stars，活跃；npm 稳定版 2.6.4，GitHub 有 3.0 beta | 大规模 GPU graph 有吸引力，但 MVP 风险偏高。 |
| `jacomyal/sigma.js` | 12k stars，活跃 | 2D 大图成熟，可作为分析视图，不适合作为第一屏。 |
| `xyflow/xyflow` | 36k stars，活跃 | 节点编辑器/流程图成熟，不符合知识星系主体验。 |

结论：主架构仍用 R3F。Phase 2 先用确定性 3D 布局；Phase 5 以后再评估 force graph 或 GPU graph。

### 2.3 本地应用壳

| 方案 | 结论 |
|---|---|
| 本地 Web App + Node Runtime | Phase 1 推荐。实现快，能直接读写本地文件，API Key 不进浏览器。 |
| Tauri | Phase 5 评估。适合后续桌面发行，但不应阻塞教学闭环验证。 |
| Electron | 备选。Node 集成顺手，但包体和安全面更大。 |

Tauri GitHub 约 107k stars，Electron 约 121k stars。两者都成熟，但第一版重点是教学 runtime 和 UI 评审，不是桌面打包。

## 3. Phase 0.5：UI Design Standard Gate

Phase 0.5 是实现前置关卡。没有完成 UI 设计评审，不允许进入 Phase 1 工程实现。

### 3.1 目的

在业务实现前先确定项目视觉语言和交互标准，避免一边写功能一边漂移配色、字体、状态编码和布局密度。

这一步不是文字描述，不是一次性草图，而是可运行、可截图、可评审的设计包。

### 3.2 必须安装或启用的设计工具

Phase 0.5 开始前必须二选一或同时使用：

```bash
npx skills add https://github.com/Leonxlnx/taste-skill
npx typeui.sh pull codex
```

如果两者不能产出符合项目需要的视觉方向，再到 GitHub 或 Google 检索更合适的搭配。引入新工具前必须说明现有工具不够的原因。

### 3.3 必须完成的产物

1. `docs/design/ui-style-guide.md`
   - 配色、字体、字号层级、间距、状态色、节点视觉编码、面板规则、按钮/图标规则、动画边界、禁用模式。
   - 必须明确“Java 工程语义色”与“深空背景”的组合方式。
   - 不允许依赖单一蓝紫霓虹或 glass card 作为主风格。

2. `docs/design/ui-review-checklist.md`
   - 从 `FRONTEND_UI_DESIGN_RULES.md` 派生项目专用评审清单。
   - 必须覆盖 4K-only 视口、canvas nonblank、文本对比度、控件稳定尺寸、无文字遮挡、图标体系、低动效模式。

3. `prototype/` 或 `apps/web/design-prototype/`
   - 使用 mock curriculum 数据实现真实可运行页面。
   - 不接 Agent Runtime，不写真实进度。
   - 视觉和交互必须接近最终产品。

4. Playwright 截图证据
   - 4K 初始星系页。
   - 节点选中状态。
   - Learn session 展开状态。
   - Provider 设置状态。
   - 错误恢复状态。

### 3.4 Prototype 必须覆盖的界面

- 4K 主屏。
- Arc Navigator。
- 3D Galaxy Canvas。
- Concept Inspector。
- Mechanism / Design / Engineering 三层教学工作台。
- Provider 设置面板。
- 加载状态、空状态、错误状态。
- 选中节点后的依赖/桥接路径高亮。
- 至少 1 个完整 Learn session 的静态或模拟流式状态。

### 3.5 评审门槛

Phase 0.5 完成后，用户必须明确批准。没有批准，不进入 Phase 1。

最低通过标准：

- 4K 截图中所有文本可读，不存在深色背景 + 低对比文字。
- 信息密度适合学习工具，不是 landing page。
- 3D 视觉有吸引力，但不牺牲教学文本阅读。
- 状态编码不只依赖颜色，还包括形态、大小、纹理或标签。
- 操作控件使用 lucide-react 图标和稳定控件形态，不使用 emoji 作为核心 UI。

## 4. 系统架构

### 4.1 总体结构

```text
knowledge-galaxy/
  apps/
    web/                 # Vite + React + R3F 前端
    runtime/             # 本地 Agent Runtime，localhost API
  packages/
    shared/              # TypeScript types + zod schemas
    curriculum/          # java-mastery markdown parser + generated JSON
    teaching-engine/     # Learn state machine, gates, prompt assembly
  docs/
    design/              # Phase 0.5 设计标准与评审清单
    superpowers/specs/   # 本规格与后续实现计划
```

### 4.2 Frontend

职责：

- 渲染 4K 3D 知识星系。
- 展示 Arc、Milestone、Concept、Prerequisite、Bridge。
- 承载 Concept Inspector 和 Learn session 工作台。
- 通过 SSE 接收 runtime 流式事件。
- 不持有 API Key。
- 不直接读写 `progress.md`。

主要依赖：

```bash
npm create vite@latest apps/web -- --template react-ts
npm install three @react-three/fiber @react-three/drei zustand lucide-react zod
npm install tailwindcss @tailwindcss/vite
npx shadcn@latest init
npx shadcn@latest add button tabs dialog command tooltip scroll-area progress dropdown-menu textarea
npm install -D @playwright/test typescript
npx playwright install
```

### 4.3 Local Agent Runtime

职责：

- 加载 `java-mastery` 规则源和 curriculum 源文件。
- 解析 curriculum，生成前端 snapshot。
- 维护 Learn state machine。
- 组装模型 prompt，调用第三方 API。
- 管理 API Key、base URL、model id。
- 写入 `progress.md`、`session/`、`logs/`。
- 做 schema validation、备份、导入/导出。

Runtime 推荐：

- Node 24。
- Hono 作为 localhost API 服务。
- zod 作为 schema validation。
- 原生 `fetch` 进行 provider 调用。
- SSE 作为教学流式事件通道。

Runtime 依赖：

```bash
npm install hono zod
npm install -D tsx @types/node
```

### 4.4 Provider Adapter

必须支持第三方 API Key，不能绑定单一 OpenAI Key。

MVP 支持：

```ts
type ProviderConfig = {
  providerId: string;
  displayName: string;
  baseUrl: string;
  apiKeyRef: string;
  model: string;
  protocol: 'openai-chat-compatible';
  supportsStreaming: true;
  supportsToolCalls: boolean;
};
```

Phase 2 可扩展：

```ts
type ProviderProtocol =
  | 'openai-chat-compatible'
  | 'openai-responses'
  | 'anthropic-messages';
```

模型只负责生成讲解、问题、反馈和总结。流程状态、文件写入、gate 检查由 runtime 控制，不交给模型自由决定。

## 5. 数据架构

### 5.1 Curriculum Source

源文件来自：

```bash
JAVA_MASTERY_SKILL_DIR=/home/liyuan/.config/skillshare/skills/java-mastery
```

路径解析优先级：

1. `JAVA_MASTERY_SKILL_DIR`
2. 本地 runtime 配置
3. 当前环境已知路径

禁止写死 `~/.claude/skills/java-mastery/`。

### 5.2 Generated Curriculum

`packages/curriculum` 生成 `curriculum.generated.json`：

```ts
type CurriculumMetadata = {
  generatedAt: string;
  sourceSkillDir: string;
  parserVersion: string;
  sourceFiles: Array<{ path: string; sha256: string }>;
};

type Arc = {
  id: string;
  number: number;
  title: string;
  prerequisites: string[];
  milestoneIds: string[];
};

type Milestone = {
  id: string;
  arcId: string;
  label: string;
  title: string;
  conceptIds: string[];
};

type Concept = {
  id: string;
  arcId: string;
  milestoneId: string;
  title: string;
  complexity: 'light' | 'medium' | 'heavy' | 'cornerstone';
  layers: ['mechanism', 'design', 'engineering'];
  prerequisites: string[];
  bridges: string[];
};
```

metadata 必须包含源文件路径、hash、生成时间和 parser version，保证数据可追踪。

### 5.3 Learning State

权威状态仍是本地 workspace 文件：

- `progress.md`
- `session/*.md`
- `notes/*`
- `exercises/*`
- `logs/*`

前端消费 runtime 生成的 JSON snapshot：

```ts
type ProgressSnapshot = {
  arcStates: Record<string, 'locked' | 'available' | 'in_progress' | 'complete'>;
  milestoneStates: Record<string, 'locked' | 'available' | 'in_progress' | 'complete'>;
  conceptStates: Record<string, {
    taught: boolean;
    taughtDate?: string;
    mastery: 0 | 1 | 2 | 3 | 4 | 5;
    spacedRepLevel?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    nextReviewDate?: string;
    knowledgeGap?: string;
  }>;
  sessionLog: Array<{
    date: string;
    arcId: string;
    topic: string;
    resumeNext: string;
  }>;
};
```

写入规则：

- session closeout 才写 `progress.md`。
- 写入前先生成备份。
- 解析失败时不覆盖原文件。
- 导入/导出必须经过 zod validation。

## 6. Learn State Machine

MVP 只实现 Learn。

```text
idle
  -> concept_selected
  -> gate_checking
  -> teaching_layer:mechanism
  -> awaiting_student_answer
  -> evaluating_answer
  -> teaching_layer:design
  -> awaiting_student_answer
  -> evaluating_answer
  -> teaching_layer:engineering
  -> awaiting_student_answer
  -> evaluating_answer
  -> session_summary
  -> persisted
```

必须执行的 `java-mastery` 规则：

- 每次最多 2 个新概念。
- 每个概念必须完成 Mechanism → Design → Engineering。
- 每层必须有用户交互点。
- 用户答错进入 correction loop。
- Engineering 层必须包含生产场景、具体数字和决策问题。
- 不能测试未介绍的概念。
- session closeout 才写状态。

UI 映射：

- Galaxy：选择 Arc / Concept。
- Concept Inspector：展示 complexity、prerequisites、bridges、三层入口。
- Session Dock：展示当前 layer、问题、用户回答、模型反馈、gate 状态。
- Right Rail：显示当前 session state、生产数字、关联路径、文件写入预览。

## 7. Local API 合约

```text
GET  /api/curriculum
GET  /api/progress
POST /api/provider/test
POST /api/session/start
GET  /api/session/:id/stream
POST /api/session/:id/answer
POST /api/session/:id/close
POST /api/progress/export
POST /api/progress/import
```

SSE event：

```ts
type TeachingEvent =
  | { type: 'assistant_delta'; text: string }
  | { type: 'layer_started'; layer: 'mechanism' | 'design' | 'engineering' }
  | { type: 'question'; questionId: string; prompt: string }
  | { type: 'evaluation'; passed: boolean; feedback: string; retry?: boolean }
  | { type: 'state_changed'; state: LearnState }
  | { type: 'persisted'; files: string[] }
  | { type: 'error'; code: string; message: string };
```

API Key 处理：

- 前端只提交 provider config。
- runtime 保存 key 或 key reference。
- 所有日志、导出、截图不得包含明文 key。
- provider test 只返回模型可用性、streaming 可用性和错误摘要。

## 8. UI 验收

唯一目标视口：

- `3840x2160`

必须验收：

- Canvas 非空像素检查。
- 18 个 Arc 可见。
- 节点选中后路径高亮。
- Concept Inspector 文本不溢出。
- Session Dock 展开后无文字遮挡。
- Learn happy path 自动测试：选择概念 → start session → Mechanism answer → Design answer → Engineering answer → closeout。
- Provider 设置错误状态可见。
- `prefers-reduced-motion` 下关闭持续动画。
- API Key 不出现在前端 bundle、日志、导出文件中。
- `progress.md` 解析失败时出现修复/导入/备份入口，不静默覆盖。

不验收：

- 移动端。
- 平板端。
- 多用户。
- 云同步。

## 9. 实施路线

### Phase 0：设计规格

- 写入本文档。
- 用户评审通过后，进入 Phase 0.5。

### Phase 0.5：UI Design Standard Gate

- 安装并启用 Taste Skill 或 TypeUI。
- 产出 `ui-style-guide.md`。
- 产出 `ui-review-checklist.md`。
- 用 mock curriculum 数据做真实可运行 prototype。
- 用 Playwright 生成 4K 截图证据。
- 用户明确批准后进入 Phase 1。

### Phase 1：Runtime 与数据

- 建立 monorepo。
- 实现 curriculum parser。
- 实现 provider config 和 provider test。
- 实现 progress snapshot 读取。
- 实现本地 API skeleton。

### Phase 2：4K Galaxy UI

- 按 Phase 0.5 标准实现 4K 主屏。
- 确定性布局渲染 Arc、Milestone、Concept。
- 实现 Concept Inspector。
- 实现选中路径高亮。

### Phase 3：Learn Agent Integration

- 实现 Learn state machine。
- 实现 SSE teaching stream。
- 实现用户回答与 evaluation loop。
- 实现三层教学 UI。

### Phase 4：持久化与验收

- session closeout 写 `progress.md` 和 `session/*.md`。
- 实现 export/import。
- Playwright 覆盖 4K 截图、canvas nonblank、Learn happy path。
- provider key 泄漏检查。

### Phase 5：增强

- 评估 `@react-three/postprocessing`。
- 评估 force graph / GPU graph。
- 评估 Tauri 包装。
- 增加 Review / Drill / Verify。

## 10. 暂缓依赖

MVP 不引入：

- `GSAP`：摄像机飞行先用 R3F `useFrame` + 小型 tween helper。
- `motion`：只有 overlay 动画复杂后再加。
- `@react-three/postprocessing`：Phase 5 再评估 Bloom。
- `d3-force-3d`：Phase 5 再评估。
- `Dexie` / SQLite：权威状态先保留在 workspace 文件。

## 11. 成功标准

Phase 4 完成后，用户可以：

1. 在 4K UI 中浏览 18 个 Arc 和概念池。
2. 点击任意可学概念，看到前置依赖、桥接关系和三层教学入口。
3. 在 UI 内完成一个 Learn session。
4. 使用第三方 API Key 驱动 Agent 教学。
5. 在 session closeout 后看到本地 `progress.md` 和 session note 被正确更新。
6. 通过 Playwright 看到 4K 截图和核心交互验收证据。
