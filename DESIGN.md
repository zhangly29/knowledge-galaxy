# Java Knowledge Galaxy — 前端 UI 设计文档 v1.0

> **设计目标**：将 `/java-mastery` 的 18 个知识弧（Arc）、~400+ 概念、三层教学流程、里程碑系统、掌握度状态机，可视化为一个沉浸式 3D 知识星系。用宇宙隐喻激发学习兴趣，替代枯燥的 markdown 阅读。

---

## 目录

1. [设计隐喻与视觉方向](#1-设计隐喻与视觉方向)
2. [技术选型与理由](#2-技术选型与理由)
3. [数据架构](#3-数据架构)
4. [项目结构](#4-项目结构)
5. [组件树与路由设计](#5-组件树与路由设计)
6. [3D 场景设计](#6-3d-场景设计)
7. [交互模型](#7-交互模型)
8. [状态管理](#8-状态管理)
9. [Shader 效果清单](#9-shader-效果清单)
10. [教学流程可视化](#10-教学流程可视化)
11. [工具依赖清单](#11-工具依赖清单)
12. [实现路线图](#12-实现路线图)

---

## 1. 设计隐喻与视觉方向

### 核心隐喻：Java 知识星系

| 概念 | 隐喻 | 视觉表现 |
|------|------|---------|
| 18 个知识弧（Arc） | **星团** | 3D 空间中缓慢自转的节点集群 |
| 里程碑（Milestone） | **轨道环** | 围绕星团核心的发光圆环 |
| 概念（Concept） | **星体** | 大小、颜色、亮度各异的光球 |
| 已掌握概念 | **被点亮的恒星** | 绿色辉光 + UnrealBloom |
| 半懂概念 | **模糊星云** | 琥珀色柔光 + 脉动 |
| 空白概念 | **暗星** | 暗红色微弱光 + 待探索粒子 |
| 依赖关系（Prerequisites） | **引力丝线** | 半透明粒子流管道 |
| 跨弧桥接（Bridge Graph） | **星际航道** | 不同颜色的流动光束 |
| 三层教学（M→D→E） | **星体内部的三层壳** | 节点点击后展开的内层结构 |
| 掌握度（Mastery ⭐） | **星体亮度等级** | 1-5 星对应不同辉光强度 |

### 视觉参考

- **activetheory.net v4** — 赛博朋克霓虹美学、暗色背景、Bloom 辉光
- **No Man's Sky 银河地图** — 星团导航、自由飞行摄像机
- **Obsidian Graph View** — 本地图 + 关联高亮（功能参考，非视觉参考）

### 配色方案

```
背景深空        #030614 → #080820 （径向渐变，模拟星云）
节点-已掌握     #3fb950 → #00ff88 → Bloom: #00ff88
节点-学习中     #d29922 → #ffaa00 → Bloom: #ff8800
节点-未开始     #8b0000 → #ff4444 → Bloom: none（暗光）
节点-选中       #58a6ff → #00ddff → Bloom: #00ccff（电蓝脉冲）
节点-基石       #c084fc → #a855f7 → Bloom: #a855f7（紫色，cornerstone）
连线-默认      rgba(88,166,255,0.12)
连线-选中      rgba(0,221,255,0.85) + Bloom
连线-桥接      rgba(168,85,247,0.5)（紫色，跨弧桥接）
UI 面板        rgba(8,12,30,0.85) + backdrop-blur: 12px
UI 文字-主     #e6edf3
UI 文字-辅     #8b949e
UI 强调色      #58a6ff → #00ddff
```

### 字体

```
标题：Inter Display（或 Geist） — sans-serif，现代几何感
正文：Inter（或系统默认） — 高可读性
代码：JetBrains Mono — 面板中展示代码片段
中文：系统默认（PingFang SC / Microsoft YaHei）
```

---

## 2. 技术选型与理由

### 2.1 构建工具：Vite

```bash
npm create vite@latest knowledge-galaxy -- --template react-ts
```

**理由**：
- 开发服务器极快（ESM native）
- React + TypeScript 开箱即用
- HMR 热更新，调试 3D 场景时修改 Shader 立即可见
- 生产构建用 Rollup，tree-shaking 优秀

### 2.2 UI 框架：React 18 + TypeScript

**理由**：
- 组件化架构天然适合"3D 场景 + UI overlay"的混合模式
- 你的知识网络有大量响应式状态（概念状态、进度、选中、下钻层级）
- React 的声明式范式让状态 → UI 的映射清晰可维护
- TypeScript 类型系统确保 ~400 个概念节点的数据结构安全
- 生态丰富（状态管理、动画、UI 组件库）

**不选 Vue/Svelte 的理由**：
- R3F（React Three Fiber）是目前最成熟的声明式 Three.js 方案
- TresJS（Vue）和 Threlte（Svelte）生态和文档不如 R3F

### 2.3 3D 渲染：React Three Fiber（R3F）+ Drei

```bash
npm install @react-three/fiber @react-three/drei three
npm install @types/three -D
```

**理由**：
- **R3F** 将 Three.js 声明式化，场景、灯光、几何体都是 React 组件
- 与 React 状态管理无缝集成 — 节点的颜色、位置、大小可以直接从 Zustand store 驱动
- **Drei** 提供开箱即用的 OrbitControls、Text、Float、Sparkles 等助手
- 支持自定义 ShaderMaterial（通过 `shaderMaterial` 扩展）
- 支持 post-processing（EffectComposer、Bloom、Afterimage）

**为什么不用 Three.js 裸写？**
- 裸写需要手动管理场景图、dispose 资源、处理 resize、对接 React 生命周期
- R3F 帮你做了这些，你可以专注于 Shader 和交互逻辑

### 2.4 状态管理：Zustand + Persist Middleware

```bash
npm install zustand
```

**理由**：
- 极简 API，无 boilerplate
- 内置 `persist` middleware → 自动持久化到 localStorage
- 支持 `subscribeWithSelector` → 高效的重渲染控制（3D 场景需要）
- TypeScript 类型推断完美
- 比 Redux 轻 10 倍，比 Jotai 更适合复杂领域模型

**数据持久化方案**：
- **当前阶段**：Zustand persist → localStorage。学习进度是个人数据，不需要服务端
- **未来可选升级**：当需要跨设备同步时，persist backend 可切换为 IndexedDB（Dexie.js）或远程 API
- **不推荐 SQLite**：这是纯前端项目，SQLite 需要 Node.js 后端或 WASM（sql.js），增加不必要的复杂度

### 2.5 UI 组件：shadcn/ui + Tailwind CSS

```bash
npm install tailwindcss @tailwindcss/vite
npx shadcn@latest init
npx shadcn@latest add button card dialog tooltip scroll-area command
```

**理由**：
- shadcn/ui 组件源码入你的项目，完全可控
- Tailwind 做 UI overlay 样式快速、一致
- 暗色主题与太空背景完美融合
- glass-morphism 面板（backdrop-blur）用 Tailwind utility 即可

### 2.6 UI 动画：Framer Motion（motion）

```bash
npm install motion
```

**理由**：
- React 原生动画方案
- 面板滑入/滑出、tooltip、搜索框、面包屑过渡
- 与 React 生命周期天然配合

### 2.7 3D 布局算法：d3-force-3d

```bash
npm install d3-force-3d
```

**理由**：
- d3-force 的 3D 扩展，支持 x/y/z 三个维度的力导向布局
- 处理 ~400 个节点 + ~500 条边在 3D 空间中的布局
- 支持自定义力（link force, charge force, center force, radial force）
- 运行在 Web Worker 中，不阻塞主线程渲染

### 2.8 后处理：@react-three/postprocessing

```bash
npm install @react-three/postprocessing
```

**理由**：
- R3F 原生的 EffectComposer 封装
- Bloom、Vignette、Noise、Glitch 等效果开箱即用
- 与 R3F 场景树无缝集成

### 2.9 数据提取：自写 Parser（Node.js 脚本）

**理由**：
- java-mastery 的源数据是 markdown 文件（arc-*.md + knowledge-map.md）
- 需要一个构建时脚本来 parse 这些 markdown，生成结构化的 JSON
- 这个 JSON 会被前端加载和消费
- 脚本只需要运行一次（或在 curriculum 更新时运行）

---

## 3. 数据架构

### 3.1 数据流

```
┌─────────────────────────────────────────────────────────────────┐
│                    Build Time（构建时）                           │
│                                                                 │
│  ~/.claude/skills/java-mastery/                                 │
│    ├── references/arcs/*.md  ──┐                                │
│    ├── references/knowledge-map.md ──┤                           │
│    └── SKILL.md ──────────────────────┤                           │
│                                        ▼                         │
│                          scripts/parse-curriculum.ts             │
│                          （Markdown → JSON）                      │
│                                        │                         │
│                                        ▼                         │
│                          src/data/curriculum.json                │
│                          （结构化知识数据）                        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    Run Time（运行时）                             │
│                                                                 │
│  curriculum.json ──> Zustand Store                              │
│                        ├── arcs: Arc[]                           │
│                        ├── milestones: Milestone[]               │
│                        ├── concepts: Concept[]                   │
│                        ├── bridges: BridgeEdge[]                 │
│                        ├── learningState: LearningState          │
│                        │     ├── conceptStatus: Map<id, Status>  │
│                        │     ├── masteryLevels: Map<id, 0-5>     │
│                        │     ├── spacedRepQueue: SpacedRepItem[] │
│                        │     └── activeSessions: Session[]       │
│                        └── uiState: UIState                      │
│                              ├── selectedNode: string | null     │
│                              ├── viewLevel: 'galaxy' | 'cluster' │
│                              ├── cameraTarget: Vector3            │
│                              └── highlightedPaths: string[]       │
│                                                                 │
│  Zustand persist middleware ──> localStorage                     │
│  （仅持久化 learningState + uiState，curriculum 不持久化）        │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 核心数据类型（TypeScript）

```typescript
// ============ 静态数据（从 curriculum.json 加载） ============

interface Arc {
  id: string;                    // "arc-01-objects"
  number: number;                // 1
  title: string;                 // "The Truth About Objects"
  titleZh: string;               // "对象的真相"
  description: string;
  part: 1 | 2 | 3;              // Part 1=Java基础, 2=Spring生态, 3=Capstone
  prerequisites: string[];       // 前置弧 ID 列表
  position: [number, number, number]; // 3D 空间中的星团中心位置（由布局算法计算）
}

interface Milestone {
  id: string;                    // "arc-01-m1"
  arcId: string;
  index: number;                 // M1, M2, M3...
  title: string;
  concepts: Concept[];
}

interface Concept {
  id: string;                    // "arc-01-m1-markword"
  arcId: string;
  milestoneId: string;
  name: string;                  // "Mark Word 位布局"
  complexity: 'light' | 'medium' | 'heavy' | 'cornerstone';
  tags: string[];                // ["memory", "lock", "object-header"]

  // 三层教学内容
  layers: {
    mechanism: string;           // Layer 1 摘要
    design: string;              // Layer 2 摘要
    engineering: string;         // Layer 3 摘要
  };

  // 前置依赖（同弧内）
  prerequisites: string[];       // Concept ID 列表
  // 跨弧桥接（由 Bridge Graph 推导）
  bridgesTo: BridgeRef[];
  bridgesFrom: BridgeRef[];
}

interface BridgeEdge {
  id: string;
  from: { arcId: string; conceptId: string };
  to: { arcId: string; conceptId: string };
  theme: string;                 // 桥接主题，如 "Mark Word → synchronized 实现"
}

// ============ 运行时状态（持久化到 localStorage） ============

type ConceptStatus = 'untaught' | 'taught' | 'mastered';
type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5;  // ⭐ 到 ⭐⭐⭐⭐⭐
type MilestoneStatus = 'locked' | 'available' | 'in-progress' | 'complete';
type ArcStatus = 'locked' | 'available' | 'in-progress' | 'complete';

interface LearningState {
  conceptStates: Record<string, {
    status: ConceptStatus;
    mastery: MasteryLevel;
    taughtDate?: string;         // ISO date
    lastReviewDate?: string;
    nextReviewDate?: string;
    spacedRepLevel: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    knowledgeGap?: string;       // 学习障碍笔记
  }>;

  milestoneStates: Record<string, MilestoneStatus>;
  arcStates: Record<string, ArcStatus>;

  sessionLog: SessionEntry[];
}

interface UIState {
  viewMode: 'galaxy' | 'cluster' | 'concept';
  focusedArcId: string | null;
  focusedConceptId: string | null;
  selectedNodeId: string | null;
  highlightedPathIds: string[];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  searchQuery: string;
  sidebarOpen: boolean;
  panelType: 'detail' | 'progress' | 'search';
}
```

### 3.3 curriculum.json 生成脚本

```
scripts/
  parse-curriculum.ts
    ├── 读取 ~/.claude/skills/java-mastery/references/arcs/*.md
    ├── 读取 ~/.claude/skills/java-mastery/references/knowledge-map.md
    ├── 解析每个 arc 文件的 YAML frontmatter + Markdown 结构
    ├── 提取概念列表、里程碑分组、复杂性标签
    ├── 构建 Prerequisite DAG（从 knowledge-map.md 的 prerequisite table）
    ├── 构建 Bridge Graph（从 knowledge-map.md 的 bridge definitions）
    └── 输出 src/data/curriculum.json
```

`curriculum.json` 约 200-300KB，构建时生成，运行时直接 `import`。

---

## 4. 项目结构

```
knowledge-galaxy/
├── public/
│   └── fonts/
│       └── JetBrainsMono-Regular.woff2
├── scripts/
│   └── parse-curriculum.ts          # 构建时脚本：Markdown → JSON
├── src/
│   ├── main.tsx                      # React 入口
│   ├── App.tsx                       # 根组件：布局 + 路由
│   ├── index.css                     # Tailwind + 全局样式
│   │
│   ├── data/
│   │   └── curriculum.json           # 构建生成的静态知识数据
│   │
│   ├── store/
│   │   ├── index.ts                  # Zustand store 组合
│   │   ├── learning-store.ts         # 学习状态（持久化）
│   │   ├── ui-store.ts               # UI 状态（部分持久化）
│   │   └── selectors.ts             # 派生状态选择器
│   │
│   ├── types/
│   │   └── index.ts                  # 所有 TypeScript 类型定义
│   │
│   ├── layout/
│   │   ├── d3-force-3d.ts            # 3D 力导向布局计算
│   │   ├── worker.ts                 # Web Worker 运行布局算法
│   │   └── preset-positions.ts      # 特殊场景的预定义布局
│   │
│   ├── scene/
│   │   ├── GalaxyScene.tsx           # 3D 场景根组件（R3F Canvas）
│   │   ├── Starfield.tsx            # 背景星空粒子（10k+ 粒子）
│   │   ├── ArcCluster.tsx           # 单个星团组件（18 个节点 + 连线）
│   │   ├── ConceptNode.tsx          # 单个概念节点（球体 + Shader）
│   │   ├── BridgeBeam.tsx           # 跨弧桥接连线（流动光束）
│   │   ├── DependencyLine.tsx       # 弧内依赖连线（粒子流）
│   │   ├── OrbitRing.tsx            # 里程碑轨道环
│   │   ├── SelectionPulse.tsx       # 选中脉冲波效果
│   │   ├── CameraRig.tsx            # 摄像机控制（OrbitControls + 飞行动画）
│   │   └── PostEffects.tsx          # 后处理（Bloom、Vignette）
│   │
│   ├── shaders/
│   │   ├── node-glow.vert           # 节点发光顶点着色器
│   │   ├── node-glow.frag           # 节点发光片元着色器
│   │   ├── beam-flow.vert           # 光束流动顶点着色器
│   │   ├── beam-flow.frag           # 光束流动片元着色器
│   │   ├── pulse-ring.vert          # 脉冲环顶点着色器
│   │   └── pulse-ring.frag          # 脉冲环片元着色器
│   │
│   ├── interaction/
│   │   ├── useRaycaster.ts          # 鼠标悬停/点击检测 Hook
│   │   ├── useNodeSelection.ts      # 节点选中逻辑
│   │   ├── useCameraFlight.ts       # GSAP 摄像机飞行 Hook
│   │   └── useKeyboard.ts           # 快捷键（/, Esc, Space）
│   │
│   ├── overlay/
│   │   ├── OverlayRoot.tsx          # UI 叠加层根容器
│   │   ├── HUD.tsx                  # 顶部 HUD 栏（面包屑、搜索、进度条）
│   │   ├── ConceptPanel.tsx         # 概念详情侧面板
│   │   ├── SearchDialog.tsx         # Cmd+K 搜索弹窗
│   │   ├── ProgressDashboard.tsx   # 学习进度仪表盘
│   │   ├── SessionPrompt.tsx        # 教学会话提示（/带我学 X）
│   │   └── MiniMap.tsx             # 右下角迷你星图
│   │
│   ├── hooks/
│   │   ├── useConceptState.ts       # 概念状态读写
│   │   ├── useProgress.ts           # 进度计算
│   │   └── useSpacedRep.ts          # 间隔重复队列
│   │
│   └── utils/
│       ├── color.ts                 # 节点/连线颜色映射
│       ├── graph.ts                 # 图遍历/路径查找
│       └── format.ts                # 日期/数字格式化
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── components.json                  # shadcn/ui 配置
└── DESIGN.md                        # 本文档
```

---

## 5. 组件树与路由设计

### 5.1 无路由设计

这是一个单页面应用，不需要 React Router。所有"导航"通过 3D 摄像机飞行 + UI 状态切换实现。

### 5.2 组件树

```
<App>
  ├── <GalaxyScene>                           ← R3F Canvas（全屏，z-index: 0）
  │   ├── <Starfield />                       ← 背景星空
  │   ├── <group ref={galaxyGroup}>
  │   │   ├── {arcs.map(arc =>
  │   │   │   <ArcCluster key={arc.id}>
  │   │   │     <OrbitRing />                 ← 里程碑环
  │   │   │     {concepts.map(concept =>
  │   │   │       <ConceptNode />             ← 节点球体
  │   │   │     )}
  │   │   │   </ArcCluster>
  │   │   │ )}
  │   │   ├── {bridges.map(bridge =>
  │   │   │   <BridgeBeam />                  ← 跨弧桥接光束
  │   │   │ )}
  │   │   └── {dependencies.map(dep =>
  │   │       <DependencyLine />              ← 弧内依赖线
  │   │     )}
  │   │   </group>
  │   ├── <SelectionPulse />                  ← 选中脉冲
  │   ├── <PostEffects />                     ← Bloom + Vignette
  │   └── <CameraRig />                       ← 摄像机 + OrbitControls
  │
  ├── <OverlayRoot>                           ← HTML Overlay（z-index: 10）
  │   ├── <HUD>
  │   │   ├── <Breadcrumb />                  ← 面包屑：总星系 › Arc › Milestone
  │   │   ├── <SearchTrigger />               ← Cmd+K 搜索入口
  │   │   └── <ProgressBar />                 ← 总体完成度进度条
  │   │
  │   ├── <ConceptPanel />                    ← 右侧滑出详情面板
  │   │   ├── <NodeInfo />                    ← 概念名称、复杂度标签
  │   │   ├── <LayerTabs />                   ← 三层内容切换
  │   │   │   ├── Layer 1: Mechanism
  │   │   │   ├── Layer 2: Design
  │   │   │   └── Layer 3: Engineering
  │   │   ├── <DependencyGraph />             ← 局部依赖图（2D 小型图）
  │   │   ├── <BridgeConnections />           ← 跨弧桥接列表
  │   │   ├── <MasteryIndicator />            ← ⭐ 掌握度
  │   │   └── <ActionButton />                ← "带我学这个" 按钮
  │   │
  │   ├── <SearchDialog />                    ← Cmd+K 弹窗
  │   ├── <ProgressDashboard />               ← P 键切换的进度仪表盘
  │   ├── <SessionPrompt />                   ← 底部教学提示条
  │   └── <MiniMap />                         ← 右下角迷你星图
  │
  └── <Toast />                               ← 通知提示（里程碑完成等）
```

---

## 6. 3D 场景设计

### 6.1 场景分层

```
Layer 3 (最远)  │  星空背景粒子        │  ~10,000 粒子，缓慢漂移
Layer 2         │  跨弧桥接连线         │  ~45 条 Bezier 曲线管道
Layer 1         │  星团（Arc Clusters）  │  18 个，分布在半径为 15 的球壳上
Layer 0         │  弧内依赖线           │  ~200 条弧内依赖线
Layer -1 (最近) │  选中特效              │  脉冲环 + 放大节点
```

### 6.2 星团（Arc Cluster）布局

18 个 Arc 的星团中心分布在两个同心球壳上，按 Part 分组：

- **Part 1（Arcs 1-8，Java 基础）**：内层球壳（半径 8），均匀分布在球面上（Fibonacci sphere）
- **Part 2（Arcs 9-17，Spring 生态）**：中层球壳（半径 12）
- **Part 3（Arc 18，Capstone）**：外层球壳（半径 15），位于顶部（北极）

每个星团内部：
- 核心节点：Arc 的主球体（较大，发光）
- 子节点：概念球体，使用局部 d3-force-3d 布局围绕核心
- 轨道环：里程碑圆环（3-7 个，按 y 轴分层）
- 概念节点分布在其所属里程碑的轨道环上

### 6.3 概念节点（Concept Node）

```
球体参数：
  - 半径：0.08 (light) → 0.15 (medium) → 0.22 (heavy) → 0.30 (cornerstone)
  - 颜色：由掌握状态决定（绿/琥珀/暗红）
  - 材质：ShaderMaterial（自定义发光 Shader）
  - 发光强度：由 Mastery Level 决定（0=无辉光, 5=最强辉光）

ShaderMaterial 特性：
  - Fresnel 边缘光（始终可见边缘轮廓）
  - 中心发光（Billboard 精灵叠加）
  - 选中时：emission 强度 2x + 颜色变为电蓝
  - 关联时：emission 强度 1.5x
  - 非关联暗化：opacity 降至 0.25

hover 时：
  - 球体放大 1.3x
  - 上方浮现 tooltip（HTML overlay，非 3D 文本）
```

### 6.4 连接线（DependencyLine）

```
弧内依赖：
  - 类型：三次贝塞尔曲线管道
  - 材质：自定义 ShaderMaterial
  - 效果：沿管道流动的发光粒子（UV 动画）
  - 颜色：默认半透明蓝，选中/关联时变亮
  - 方向：粒子从被依赖节点流向依赖节点（知识流动方向）

跨弧桥接（BridgeBeam）：
  - 类型：更粗的管道（半径 0.03 vs 0.01）
  - 颜色：紫色（#a855f7）
  - 效果：脉冲式发光（sin 调制）
  - 虚线风格（dash pattern in shader）
```

### 6.5 后处理（PostEffects）

```
EffectComposer pass 顺序：
  1. RenderPass（场景正常渲染）
  2. UnrealBloomPass：
     - threshold: 0.1
     - strength: 1.5（全局）
     - radius: 0.4
  3. VignettePass：
     - darkness: 0.5
     - offset: 0.3
  4. （可选）NoisePass：
     - opacity: 0.02（模拟胶片颗粒）
```

---

## 7. 交互模型

### 7.1 鼠标操作

| 操作 | 上下文 | 行为 |
|------|--------|------|
| 左键拖拽 | 空白区域 | 旋转视角（OrbitControls） |
| 右键拖拽 | 空白区域 | 平移视角 |
| 滚轮 | 任意 | 缩放（0.1x ~ 5x） |
| 悬停 | 节点上 | 节点放大 + tooltip 显示概念名称 |
| 单击 | 节点上 | **选中节点**：高亮关联路径 + 右侧面板滑出 |
| 双击 | 节点上 | **下钻**：摄像机飞入到该节点所在星团 |
| 双击 | 空白 | **回退**：摄像机飞回上一层视图 |
| 单击 | 空白 | 取消选中 |

### 7.2 键盘快捷键

| 快捷键 | 行为 |
|--------|------|
| `Space` | 重置视角到总星系全景 |
| `Esc` | 取消选中 / 关闭面板 |
| `Cmd+K` 或 `/` | 打开搜索弹窗 |
| `P` | 切换进度仪表盘 |
| `1` / `2` / `3` | 在详情面板中切换 Layer 1 / 2 / 3 |
| `→` / `←` | 在关联节点间跳转 |
| `F` | 聚焦（Fly to）当前选中节点 |

### 7.3 摄像机飞行

使用 GSAP 驱动摄像机从当前位置平滑过渡到目标位置：

```typescript
// 伪代码
function flyToNode(conceptId: string) {
  const targetPos = getNodeWorldPosition(conceptId);
  const lookAt = targetPos;
  const cameraPos = targetPos.add(new Vector3(2, 1, 3)); // 节点前方

  gsap.timeline()
    .to(camera.position, {
      x: cameraPos.x, y: cameraPos.y, z: cameraPos.z,
      duration: 1.2, ease: 'power2.inOut'
    }, 0)
    .to(controls.target, {
      x: lookAt.x, y: lookAt.y, z: lookAt.z,
      duration: 1.2, ease: 'power2.inOut'
    }, 0);
}
```

### 7.4 关联路径高亮（核心交互）

当用户点击一个节点时：

1. **扩展选区**：
   - 当前节点的所有 `prerequisites`（入边）和 `dependents`（出边）加入高亮集
   - 跨弧桥接（`bridgesTo` / `bridgesFrom`）加入高亮集
   - 高亮集内的节点保持正常亮度
   - 高亮集外的节点 opacity → 0.2

2. **路径动画**：
   - 高亮集中的连线从半透明变为高亮
   - 连线上的粒子流加速（从 0.5x → 2x）
   - 每个高亮连线依次点亮（stagger 50ms）

3. **节点脉冲**：
   - 选中节点发出环形脉冲波（每 1.5s 一次）

4. **面板更新**：
   - 右侧面板滑入，展示该节点的三层教学摘要
   - 展示前置依赖列表（可点击跳转）
   - 展示"带我学这个"按钮 → 点击后复制 `/java learn {concept}` 到剪贴板

---

## 8. 状态管理

### 8.1 Zustand Store 设计

```typescript
// store/learning-store.ts
interface LearningStore {
  // 状态数据
  conceptStates: Record<string, ConceptState>;
  milestoneStates: Record<string, MilestoneStatus>;
  arcStates: Record<string, ArcStatus>;
  sessionLog: SessionEntry[];

  // Actions
  markConceptTaught: (conceptId: string) => void;
  setMastery: (conceptId: string, level: MasteryLevel) => void;
  updateSpacedRep: (conceptId: string, passed: boolean) => void;
  completeMilestone: (milestoneId: string) => void;
  addKnowledgeGap: (conceptId: string, note: string) => void;
  recordSession: (entry: SessionEntry) => void;
}

// store/ui-store.ts
interface UIStore {
  viewMode: 'galaxy' | 'cluster' | 'concept';
  focusedArcId: string | null;
  focusedConceptId: string | null;
  selectedNodeId: string | null;
  highlightedPathIds: string[];
  sidebarOpen: boolean;
  panelTab: 'mechanism' | 'design' | 'engineering';
  searchOpen: boolean;
  dashboardOpen: boolean;

  // Actions
  selectNode: (id: string | null) => void;
  drillInto: (arcId: string) => void;
  drillOut: () => void;
  openSearch: () => void;
  openDashboard: () => void;
  setPanelTab: (tab: string) => void;
}
```

### 8.2 持久化策略

```typescript
// Zustand persist 配置
const useLearningStore = create<LearningStore>()(
  persist(
    (set, get) => ({ /* ... */ }),
    {
      name: 'java-galaxy-learning-state',  // localStorage key
      partialize: (state) => ({
        conceptStates: state.conceptStates,
        milestoneStates: state.milestoneStates,
        arcStates: state.arcStates,
        sessionLog: state.sessionLog.slice(-20), // 只保留最近 20 条
      }),
      version: 1,  // 未来升级时做 migration
    }
  )
);
```

---

## 9. Shader 效果清单

### 9.1 节点发光（node-glow）

**文件**：`src/shaders/node-glow.{vert,frag}`

**效果**：
- 球体表面 Fresnel 边缘光（边缘比中心亮）
- 内部辉光基于 dot(normal, viewDirection)
- 颜色和强度由 uniform 控制（从 Zustand state 传入）

**关键 uniform**：
```glsl
uniform vec3 uColor;        // 节点颜色
uniform float uGlowIntensity; // 辉光强度 (0.0-2.0)
uniform float uTime;        // 时间（用于脉动）
uniform bool uIsSelected;   // 是否选中（控制脉冲）
```

### 9.2 光束流动（beam-flow）

**文件**：`src/shaders/beam-flow.{vert,frag}`

**效果**：
- 沿 Bezier 曲线管道的粒子流
- UV 坐标的 u 方向随时间偏移（flow animation）
- 粒子密度由 noise 函数调制（避免均匀分布）

**关键 uniform**：
```glsl
uniform float uTime;        // 驱动流动
uniform float uSpeed;       // 流动速度（选中时加速）
uniform float uOpacity;     // 透明度
uniform vec3 uColor;        // 光束颜色
```

### 9.3 脉冲环（pulse-ring）

**文件**：`src/shaders/pulse-ring.{vert,frag}`

**效果**：
- 选中节点周围的环形波纹
- 从节点中心向外扩散，逐渐衰减
- 环形宽度随时间增加（正比于距离）

**关键 uniform**：
```glsl
uniform float uTime;        // 控制扩散周期
uniform float uRadius;      // 当前环半径
```

---

## 10. 教学流程可视化

### 10.1 三层教学内容展示

在 ConceptPanel 中，用三个 Tab 展示机制的三个层次：

```
┌──────────────────────────────────────┐
│  Mark Word 位布局        [cornerstone] │
│  ⭐⭐⭐☆☆  Mastery Level              │
├──────────────────────────────────────┤
│  [Mechanism] [Design] [Engineering]  │  ← Tab 切换
├──────────────────────────────────────┤
│                                      │
│  什么是 Mark Word？                    │
│                                      │
│  Java 对象头中 64 位的元数据区域，       │
│  存储了 hashCode、GC 年龄、              │
│  锁状态标志...                          │
│                                      │
│  📊 示意图（Canvas 绘制）               │
│  ┌─────────────────────────────┐     │
│  │ [hash:25][age:4][biased:1]..│     │
│  └─────────────────────────────┘     │
│                                      │
│  🔗 桥接：                            │
│  → synchronized 实现 (Arc 5)         │
│  → 对象内存布局 (Arc 6)               │
│                                      │
│  📋 前置依赖：                         │
│  ← 对象创建流程 (Arc 1 - M1)          │
│                                      │
├──────────────────────────────────────┤
│  [ 🚀 带我学这个 ]   [ 📝 标记已掌握 ]  │
└──────────────────────────────────────┘
```

### 10.2 进度可视化

**宏观进度（HUD 顶部）**：
```
████████████░░░░░░░░░░░░░░  42%  总星系点亮
18 弧中 3 完成  |  7 里程碑完成  |  68/412 概念已掌握
```

**星团进度（悬停 Arc 时 tooltip）**：
```
Arc 1: The Truth About Objects
M1 ✅ M2 ✅ M3 🔄 M4 ⬜ M5 ⬜ M6 ⬜ M7 ⬜
12/37 concepts mastered
```

**节点状态视觉编码**：

| 状态 | 颜色 | 辉光 | 大小 | 粒子环绕 |
|------|------|------|------|---------|
| ⬜ 未学 | 暗红 #8b0000 | 无 | 基准 | 无 |
| ✅ 已学 | 绿 #3fb950 | 弱 | 基准 | 无 |
| 🔄 学习中 | 琥珀 #ffaa00 | 中 + 脉动 | 基准 | 有（缓慢环绕） |
| ⭐⭐+ | 绿 #00ff88 | 强 | 基准 × 1.2 | 有（快速环绕） |
| Cornerstone | 紫 #a855f7 | 强 | 基准 × 1.5 | 多重轨道环 |

### 10.3 间隔重复提醒

当概念的下一次复习日期已到时：

- 节点顶部出现一个小型沙漏图标（HTML overlay）
- 节点发出柔和的脉动（不同于选中脉冲）
- HUD 中显示"待复习: N 个概念"

### 10.4 里程碑完成动画

当一个里程碑的所有概念被掌握时：

1. 里程碑轨道环从暗色变为亮色（shader transition）
2. 一个粒子爆发效果从环中向外扩散
3. HUD 显示 toast 通知："🎉 M3: Mark Word & Object Layout 完成！"
4. 如果有解锁的新里程碑，其轨道环从 locked 变为 available

---

## 11. 工具依赖清单

### 11.1 生产依赖

```json
{
  "dependencies": {
    "three": "^0.170.0",
    "@react-three/fiber": "^8.17.0",
    "@react-three/drei": "^9.114.0",
    "@react-three/postprocessing": "^2.16.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "zustand": "^4.5.0",
    "motion": "^11.0.0",
    "d3-force-3d": "^3.0.0",
    "gsap": "^3.12.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.5.0"
  }
}
```

### 11.2 开发依赖

```json
{
  "devDependencies": {
    "typescript": "^5.5.0",
    "vite": "^6.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/three": "^0.170.0",
    "shadcn": "^2.1.0",
    "eslint": "^9.0.0",
    "prettier": "^3.3.0"
  }
}
```

### 11.3 依赖用途速查

| 依赖 | 用途 | 是否可省略 |
|------|------|-----------|
| `three` | 3D 渲染核心 | ❌ 不可替代 |
| `@react-three/fiber` | React 声明式 Three.js | ❌ 核心架构 |
| `@react-three/drei` | 3D 助手（OrbitControls, Text, Float 等） | ⚠️ 可自写但成本高 |
| `@react-three/postprocessing` | Bloom + Vignette 后处理 | ⚠️ 可自写但成本高 |
| `react` / `react-dom` | UI 框架 | ❌ 核心架构 |
| `zustand` | 状态管理 + localStorage 持久化 | ⚠️ 可换 Redux/Jotai |
| `motion` | UI overlay 动画 | ⚠️ 可换纯 CSS |
| `d3-force-3d` | 3D 力导向布局 | ❌ 核心功能 |
| `gsap` | 摄像机飞行动画 | ⚠️ 可自写 tween |
| `tailwindcss` | UI overlay 样式 | ⚠️ 可换 CSS Modules |
| `shadcn/ui` | UI 组件（Dialog, Panel, Tabs 等） | ⚠️ 可自写组件 |
| `clsx` + `tailwind-merge` | Tailwind class 合并工具 | 可省略（便利工具） |

### 11.4 不引入的依赖及理由

| 不引入 | 理由 |
|--------|------|
| React Router | 单页应用，所有导航通过 3D 摄像机 + UI 状态完成 |
| Redux / Jotai | Zustand 足够，更轻量 |
| Next.js | 纯前端 SPA，不需要 SSR。Vite 构建更快 |
| SQLite / Dexie.js | 当前阶段 localStorage 足够。未来需要跨设备同步时可加 |
| Ant Design / MUI | 太重。shadcn/ui 源码可控，样式更契合暗色太空主题 |
| React Spring | GSAP 处理 3D 摄像机动画更直接 |

---

## 12. 实现路线图

### Phase 1：项目骨架 + 静态星系（预计 8-12h）

- [ ] Vite + React + TypeScript 项目初始化
- [ ] Tailwind CSS + shadcn/ui 配置
- [ ] curriculum.json 生成脚本（parse-curriculum.ts）
- [ ] Zustand store 基础结构
- [ ] R3F Canvas + Starfield 背景
- [ ] 18 个 Arc 星团在 3D 空间中渲染（静态位置）
- [ ] 基础 OrbitControls
- [ ] 基础 Bloom 后处理

**验证标准**：浏览器中可见 18 个星团在星空背景中，可以旋转缩放。

### Phase 2：节点与连线（预计 10-15h）

- [ ] ConceptNode 组件 + 自定义 Shader（node-glow）
- [ ] 节点颜色/大小由复杂度和状态决定
- [ ] d3-force-3d 布局计算（在 Web Worker 中）
- [ ] DependencyLine 弧内连线（beam-flow shader）
- [ ] BridgeBeam 跨弧连线（虚线 + 脉冲）
- [ ] OrbitRing 里程碑轨道环
- [ ] 节点 hover 效果 + tooltip

**验证标准**：所有节点可 hover，连线可见，布局合理不重叠。

### Phase 3：交互与路径高亮（预计 10-15h）

- [ ] Raycaster 点击检测（useRaycaster）
- [ ] 节点选中 + 关联路径高亮
- [ ] 非关联节点暗化
- [ ] SelectionPulse 脉冲波效果
- [ ] ConceptPanel 侧面板（shadcn/ui）
- [ ] 三层内容 Tab 切换
- [ ] 进度条 HUD
- [ ] GSAP 摄像机飞行动画

**验证标准**：点击节点后关联路径亮起，面板滑出显示内容，双击可下钻。

### Phase 4：教学流程集成（预计 8-12h）

- [ ] SearchDialog（Cmd+K 搜索全部 ~400 概念）
- [ ] 面包屑导航
- [ ] SessionPrompt 底部教学提示
- [ ] 里程碑完成动画
- [ ] ProgressDashboard（P 键切换）
- [ ] MiniMap 右下角迷你星图
- [ ] 节点状态手动标记（右键菜单）
- [ ] 学习进度自动持久化

**验证标准**：可以从搜索找到一个概念 → 飞过去 → 查看三层内容 → 点击"带我学" → 复制命令。进度自动保存。

### Phase 5：打磨与性能（预计 5-8h）

- [ ] 性能优化（InstancedMesh 用于星空、LOD 用于节点）
- [ ] 移动端响应式（触屏手势适配）
- [ ] 加载动画（星系形成动画）
- [ ] 第一次使用引导（onboarding overlay）
- [ ] 访问性优化（键盘导航）
- [ ] 错误边界处理

**验证标准**：桌面端 60fps，移动端 30fps+，初次加载有引导。

---

## 附录 A：与 activetheory.net 的差距认知

| 维度 | activetheory.net v6 | 我们的 Knowledge Galaxy |
|------|---------------------|------------------------|
| 引擎 | 自研 WebGL PBR 引擎，多 pass 合成渲染 | Three.js + R3F，单 pass + Bloom |
| 资产 | 专业 3D 建模（城市、建筑、屏幕）、视频纹理 | 程序化几何体（球、管道、粒子），无外部资产 |
| 着色器 | 自定义 PBR 管线（BaseColor/Normal/MRO/Env 六张贴图） | 自定义发光 Shader（2-3 个 uniform 控制） |
| 团队 | 设计师 + 3D 美术 + WebGL 工程师 + Shader 专家，数月开发 | 1 人全栈，2-3 周业余时间 |
| 目标 | 展示创意工作室的品牌实力 | 激发个人学习兴趣 + 可视化知识体系 |
| 预算 | 商业项目级别 | 个人学习工具 |

**我们的优势**：
- **数据驱动**：400+ 个有意义的节点，不是纯视觉效果
- **功能深度**：搜索、三层内容、进度追踪、间隔重复 — 这是真正的学习工具
- **可维护性**：React + TypeScript + Zustand，标准的现代前端架构

---

## 附录 B：关键设计决策记录

1. **为什么不用 R3F 的 `<Text>` 渲染节点标签？**
   → 400+ 个文本 mesh 会严重拖累性能。标签在 hover/选中时用 HTML overlay 渲染，只在需要时显示。

2. **为什么用 d3-force-3d 而不是自写布局？**
   → 力导向布局的收敛算法很复杂（Barnes-Hut optimization、碰撞检测）。d3-force 经过十多年验证。

3. **为什么 curriculum 用构建时 JSON 而不是运行时解析？**
   → Markdown 解析成本高（需要处理 YAML frontmatter、表格、列表）。构建时生成 JSON 意味着浏览器只需 `import` 一个静态文件。

4. **为什么 localStorage 而不是 IndexedDB？**
   → 学习状态数据量小（< 100KB），localStorage 的 5MB 限制完全足够。IndexedDB 的异步 API 增加复杂度。未来需要时可无缝迁移（Zustand persist 支持自定义 storage backend）。

---

> **文档版本**：v1.0  
> **作者**：deepseek v4 pro  
> **日期**：2026-06-07  
> **下次评审**：Phase 1 完成后 或 技术选型发生重大变更时
