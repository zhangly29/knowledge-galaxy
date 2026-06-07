##  需求

我想要做一个java知识地图的UI设计。 将 `/java-mastery` 的整个知识地图和教学流程可视化。包含以下特点：

  1. java的关键节点(java核心,并发,spring..etc)，这是宏观
  2. 每个节点下的概念池拓展. 这是微观.
  3. 宏观节点，微观节点共同组成知识网络，它是体系化的。 每一个节点/概念都有可能和其他的节点存在关联。点击任何一个节点/概念，可以点亮与之关联的路径。
  4. 学习不再是线性的，我可以从地图的任何一个节点开始，不断的完善整个知识网络。

---


##    背景

`knowledge-network.html`  `knowledge-data.js` 是之前做的一版demo，但是太简单了，UI设计无法达到我的要求，功能也无法达到我的要求。 请参考 [activetheory.net](https://activetheory.net/work)  的效果，以及 `FRONTEND_UI_DESIGN_RULES.md` 里面的UI工具库，告诉我应该用哪些工具？ UI怎么设计？  `user_profile.md` 是我的用户画像，由于 `/java-mastery` 太枯燥，所以才要可视化。我需要惊艳的设计来激发的我学习兴趣。 

 具体选择什么框架则需要你根据情况来考虑： 宏观方面的节点是固定的，可以提前渲染。但是底下的概念池，以及它们之间的关联则是响应式，实时渲染。而且需要强用户交互。 要把 `/java-mastery` 的教学流程，概念池，里程碑..etc 跟随着SKILL的流程 可视化到 UI 展示上 

---

## 第一次评审

  • 主要问题

  1. DESIGN.md:134 的持久化策略过于乐观。localStorage 可以作为 MVP，但它是同步 API，缺少导入/导出、备份、schema migration、数据损坏恢复、跨浏览器迁移策略。学习进度是核心资产，不只是 UI 偏好。建议：MVP 仍用 Zustand persist，但必须补上 version + migrate + export/import JSON + reset
     + data validation；如果 sessionLog、笔记、复习队列继续增长，第二阶段切 Dexie/IndexedDB。

  2. DESIGN.md:205 的数据源路径写成 ~/.claude/skills/java-mastery/，和当前环境不匹配。当前 skill 路径是 /home/liyuan/.config/skillshare/skills/java-mastery/。这会让 parser 从设计阶段就不可移植。建议改成显式配置：JAVA_MASTERY_SKILL_DIR 或读取 /home/liyuan/.ai/env.json，并把 parser
     输入源、版本、生成时间写进 curriculum.json metadata。

  3. DESIGN.md:153 同时引入 motion 和 DESIGN.md:606 的 GSAP，但用途边界不够硬。FRONTEND_UI_DESIGN_RULES.md 要求“smallest effective toolchain”和逐个引入工具。建议：MVP 只保留 motion 做 overlay 动画，摄像机飞行先用 @react-three/fiber frame loop 或一个小 tween helper；只有出现复杂
     timeline 再引入 GSAP。

  4. DESIGN.md:47 的视觉方向基本符合“沉浸式 UI”，但有明显违反风险：紫/蓝霓虹、glass panel、Bloom 是主视觉核心，而 /home/liyuan/projects/java-read/FRONTEND_UI_DESIGN_RULES.md:395 明确把“依赖 purple/blue gradients、glass cards”列为反模式。不是不能用，而是现在太单一。建议增加第二视
     觉层：Java 工程语义色、状态纹理、节点形态差异、阅读面板的高对比纸面层，避免整页只有深蓝紫发光。

  5. DESIGN.md:930 把性能优化、移动端、可访问性放到 Phase 5 太晚。对 3D/canvas 产品，这些不是打磨项，是架构约束。FRONTEND_UI_DESIGN_RULES.md 要求 3D/canvas 必须做 nonblank/render 检查和桌面/移动截图。建议 Phase 1 就加入性能预算：初屏加载时间、节点数量上限、低配模式、prefers-
     reduced-motion、无 WebGL fallback、移动端触控策略。

  6. DESIGN.md:780 的 ConceptPanel 草图用了大量 emoji 和“带我学”大按钮，和规则里“工具按钮优先图标、避免说明性文字、熟悉控件模式”的方向有偏差。建议用 lucide-react 图标体系替代 emoji，把状态表达从装饰符号转为稳定组件：Tabs、Badge、Progress、Tooltip、Command、Dropdown、ToggleGroup。

  技术架构判断

  Vite + React + TypeScript + R3F 是合理主线。这个项目本质是 3D 图谱工具，不是普通 dashboard，R3F 比裸 Three.js 更适合维护。Zustand 也合适，但 store 需要拆清楚：静态 curriculum 不进 store；布局结果、选择状态、学习状态分离；高频渲染状态不要直接驱动大量 React re-render。

  我建议 MVP 依赖收敛为：react、vite、typescript、three、@react-three/fiber、@react-three/drei、zustand、tailwindcss、shadcn/ui、lucide-react。@react-three/postprocessing、d3-force-3d、motion 可进 Phase 2。gsap 暂缓。

  UI 规则符合度

  部分符合：它明确了产品类型、沉浸式方向、组件基础、3D 技术、交互模型，这符合 /home/liyuan/projects/java-read/FRONTEND_UI_DESIGN_RULES.md:46 对 animation-heavy/immersive UI 的分类。

  不完全符合：还缺“最小工具链”“视觉 QA 闭环”“响应式截图验收”“颜色不过度单一”“稳定尺寸与文本不溢出”“可访问性和低动效模式”。这些应该写进 DESIGN.md 的验收标准，而不是实现后再补。

  可引入的工具 / skill

  可以引入，但要克制：

  - Taste Skill 或本地 TypeUI：适合先产出一页“视觉方向约束”，解决现在霓虹玻璃感过强的问题。
  - shadcn/ui：适合 overlay、Dialog、Command、Tabs、Tooltip、ScrollArea、Progress。
  - lucide-react：建议加入，替代 emoji 和手写 SVG。
  - Playwright：必须加入 UI 验收，尤其是桌面/移动截图、canvas nonblank、文本不重叠。
  - Deslint：如果环境可用，可以用于 token drift、任意颜色、spacing 检查。
  - Pretext：暂不需要。当前不是复杂排版问题。
  - Magic UI / Aceternity：不建议作为核心依赖。这个是工具型学习界面，不是 landing page；最多参考局部动效，不要复制整套风格。

  结论

  设计方向值得做，但现在的 DESIGN.md 更像“完整愿景稿”，还不是可执行的前端架构规格。优先修改四块：持久化安全边界、数据源配置、MVP 依赖收敛、UI 规则验收清单。这样再进入 Phase 1，会比直接按当前文档开工稳很多。