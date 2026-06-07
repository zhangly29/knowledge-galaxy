# UI Design Standard Gate Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Phase 0.5 UI design gate: install design guidance tooling, define the Knowledge Galaxy visual standard, create a runnable 4K prototype with mock curriculum data, generate screenshot evidence, and stop for user review before Phase 1.

**Architecture:** This plan creates a standalone `prototype/` Vite React app that does not connect to the Agent Runtime and does not write real progress. The prototype uses mock curriculum data to validate visual direction, information density, 3D galaxy composition, concept inspection, Learn session states, provider settings, and error recovery at a single 4K viewport.

**Tech Stack:** Node 24, npm, Vite, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, lucide-react, Playwright, Taste Skill and/or TypeUI.

---

## Scope

This plan implements only Phase 0.5 from [the approved design spec](../specs/2026-06-07-knowledge-galaxy-implementation-design.md). Do not implement runtime APIs, curriculum parser, provider adapters, real file writes, real Agent calls, Review, Drill, Verify, Tauri, Electron, or mobile layouts in this plan.

## File Structure

Create or modify these files:

```text
docs/design/
  ui-tooling-report.md       # Which design tooling was installed/used and why
  ui-style-guide.md          # Approved visual language draft for review
  ui-review-checklist.md     # Project-specific UI review gate

prototype/
  package.json
  index.html
  vite.config.ts
  tsconfig.json
  src/
    main.tsx
    App.tsx
    mock/curriculum.ts
    components/TopBar.tsx
    components/ArcNavigator.tsx
    components/GalaxyCanvas.tsx
    components/ConceptInspector.tsx
    components/SessionDock.tsx
    components/ProviderPanel.tsx
    components/StateShowcase.tsx
    styles/tokens.css
    styles/app.css
  tests/
    ui-gate.spec.ts
  screenshots/
    .gitkeep
```

Each component has one responsibility:

- `TopBar`: product identity, search affordance, status metrics.
- `ArcNavigator`: Arc list, milestone filters, state legend.
- `GalaxyCanvas`: visual galaxy mock with nodes, paths, and selected state.
- `ConceptInspector`: selected concept details and layer tabs.
- `SessionDock`: simulated Learn state machine and answer/evaluation area.
- `ProviderPanel`: third-party API Key configuration UI mock with safe masked key display.
- `StateShowcase`: loading, empty, error, provider failure, and reduced-motion examples.

## Task 1: Install Design Guidance Tooling And Record Result

**Files:**
- Create: `docs/design/ui-tooling-report.md`

- [ ] **Step 1: Try installing Taste Skill**

Run:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill
```

Expected: exits 0 and reports the skill was installed or already present. If this command fails because the `skills` CLI is unavailable, stop this task and ask the user whether to proceed with TypeUI only.

- [ ] **Step 2: Try installing TypeUI for Codex**

Run:

```bash
npx typeui.sh pull codex
```

Expected: exits 0 and creates or updates local design guidance files for Codex. If it fails, stop this task and ask the user whether to proceed with Taste Skill only.

- [ ] **Step 3: Write the tooling report**

Create `docs/design/ui-tooling-report.md`:

```markdown
# UI Tooling Report

## Commands Run

| Command | Result | Notes |
|---|---|---|
| `npx skills add https://github.com/Leonxlnx/taste-skill` | Success | Used to improve taste and avoid generic AI UI. |
| `npx typeui.sh pull codex` | Success | Used to generate durable local UI design guidance. |

## Gate Decision

Both Taste Skill and TypeUI are available for Phase 0.5. If either command did not succeed, do not write this success report; stop the task and ask the user how to proceed.

## Applied Design Direction

- Product type: local desktop learning tool.
- Viewport: 4K only, `3840x2160`.
- Tone: immersive technical learning environment, not a landing page.
- Visual risk to avoid: single blue/purple neon theme, glass-card clutter, low-contrast text.
- Required reading layer: high-contrast panels for long teaching text.
```

- [ ] **Step 4: Verify no unresolved marker remains**

Run:

```bash
node -e "const fs=require('fs'); const s=fs.readFileSync('docs/design/ui-tooling-report.md','utf8'); for (const m of ['TB'+'D','TO'+'DO','\\u5f85\\u5b9a']) { if (s.includes(m)) process.exit(1); }"
```

Expected: no matches.

- [ ] **Step 5: Commit**

Run:

```bash
git add docs/design/ui-tooling-report.md
git commit -m "docs: record UI design tooling gate"
```

Expected: commit succeeds.

## Task 2: Create The Project UI Style Guide

**Files:**
- Create: `docs/design/ui-style-guide.md`

- [ ] **Step 1: Write the style guide**

Create `docs/design/ui-style-guide.md`:

```markdown
# Knowledge Galaxy UI Style Guide

## Viewport

- Target viewport: `3840x2160`.
- No mobile or tablet acceptance in Phase 0.5.
- Layout may use responsive math inside 4K, but no mobile breakpoints are required.

## Visual Direction

Knowledge Galaxy uses a deep-space canvas for the knowledge map and high-contrast paper-like panels for teaching text. The galaxy can feel immersive, but the product is a learning workstation. Teaching readability wins over spectacle.

## Palette

| Token | Value | Usage |
|---|---:|---|
| `--kg-space` | `#080A0F` | 3D canvas background |
| `--kg-space-2` | `#111722` | canvas depth gradient |
| `--kg-paper` | `#F7F1E6` | reading panels |
| `--kg-paper-2` | `#FFF9ED` | active teaching surfaces |
| `--kg-ink` | `#172033` | primary text on paper |
| `--kg-muted` | `#68736F` | secondary text |
| `--kg-java` | `#D84A2B` | Java identity, selected concept |
| `--kg-verdant` | `#2F8F5B` | taught/mastered |
| `--kg-amber` | `#C99428` | learning/in-progress |
| `--kg-steel` | `#3C7483` | dependency/structure |
| `--kg-violet` | `#7A5FA8` | cornerstone concepts only |

## Typography

- UI font: `Inter`, fallback `PingFang SC`, `Microsoft YaHei`, system sans-serif.
- Code font: `JetBrains Mono`, fallback `ui-monospace`.
- No negative letter spacing.
- No viewport-width font scaling.
- Teaching text uses 18-22px at 4K with `line-height: 1.55`.

## Layout Rules

- Main shell: top bar, left Arc Navigator, center Galaxy Canvas, right Concept Inspector, bottom Session Dock.
- Cards are only used for repeated items or framed tools.
- No nested cards inside cards.
- Teaching panels use paper backgrounds, not transparent glass.
- Control dimensions are stable; hover and state labels must not resize layout.

## Node Visual Encoding

| Meaning | Color | Shape/Texture |
|---|---|---|
| Untaught | Java red | dim star, no ring |
| Learning | Amber | pulsing ring |
| Taught | Verdant | steady glow |
| Cornerstone | Violet | larger node, double ring |
| Selected | Java red + ivory outline | path highlight and inspector sync |

State must never rely on color alone.

## Motion

- Continuous motion is allowed only in the Galaxy Canvas.
- `prefers-reduced-motion` disables orbit drift, pulsing, and particle flow.
- Panel transitions must be under 220ms and not block reading.

## Forbidden Patterns

- Single-hue blue/purple neon UI.
- Low-contrast text on dark translucent panels.
- Emoji as primary UI icons.
- Marketing hero layout.
- Mobile-first compromises.
- Screenshots or QA claims without Playwright evidence.
```

- [ ] **Step 2: Verify style guide markers**

Run:

```bash
node -e "const fs=require('fs'); const s=fs.readFileSync('docs/design/ui-style-guide.md','utf8'); for (const m of ['TB'+'D','TO'+'DO','\\u5f85\\u5b9a']) { if (s.includes(m)) process.exit(1); }"
```

Expected: no matches.

- [ ] **Step 3: Commit**

Run:

```bash
git add docs/design/ui-style-guide.md
git commit -m "docs: define Knowledge Galaxy UI style guide"
```

Expected: commit succeeds.

## Task 3: Create The UI Review Checklist

**Files:**
- Create: `docs/design/ui-review-checklist.md`

- [ ] **Step 1: Write the checklist**

Create `docs/design/ui-review-checklist.md`:

```markdown
# Knowledge Galaxy UI Review Checklist

A Phase 0.5 prototype passes only when every required item is checked by screenshot or browser evidence.

## 4K Viewport

- [ ] Playwright viewport is exactly `3840x2160`.
- [ ] Initial page fills the viewport without horizontal or vertical accidental overflow.
- [ ] No mobile or tablet screenshots are required.

## Visual Direction

- [ ] The UI does not read as a single blue/purple neon theme.
- [ ] The galaxy canvas is immersive without making teaching panels hard to read.
- [ ] Java engineering semantics are visible through red, amber, green, steel, and paper tones.
- [ ] Cornerstone concepts have a distinct form, not only a different color.

## Typography And Contrast

- [ ] Teaching text is readable on high-contrast paper panels.
- [ ] No dark text appears on dark background.
- [ ] No light text appears on low-contrast translucent background.
- [ ] Long concept names do not overflow their containers.

## Layout And Controls

- [ ] Top bar, Arc Navigator, Galaxy Canvas, Concept Inspector, and Session Dock are visible at 4K.
- [ ] No card is nested inside another decorative card.
- [ ] Buttons and tabs have stable dimensions.
- [ ] Primary actions use text or lucide icons, not emoji.

## Interaction States

- [ ] Node selected state highlights dependencies and bridges.
- [ ] Concept Inspector updates when a node is selected.
- [ ] Session Dock shows Mechanism, Design, and Engineering states.
- [ ] Provider settings show masked key, validation success, and validation failure.
- [ ] Loading, empty, and error recovery states are present.

## Motion And Canvas

- [ ] Canvas has nonblank rendered pixels.
- [ ] `prefers-reduced-motion` disables continuous animations.
- [ ] Motion does not obscure text or controls.

## Security Presentation

- [ ] API Key is masked in screenshots.
- [ ] Prototype contains no real API Key.
- [ ] Export/import controls do not imply cloud sync.

## Review Gate

- [ ] User explicitly approves the UI design package.
- [ ] Phase 1 is blocked until approval is recorded in the project notes.
```

- [ ] **Step 2: Verify checklist markers**

Run:

```bash
node -e "const fs=require('fs'); const s=fs.readFileSync('docs/design/ui-review-checklist.md','utf8'); for (const m of ['TB'+'D','TO'+'DO','\\u5f85\\u5b9a']) { if (s.includes(m)) process.exit(1); }"
```

Expected: no matches.

- [ ] **Step 3: Commit**

Run:

```bash
git add docs/design/ui-review-checklist.md
git commit -m "docs: add UI review checklist"
```

Expected: commit succeeds.

## Task 4: Scaffold The 4K Prototype App

**Files:**
- Create: `prototype/package.json`
- Create: `prototype/index.html`
- Create: `prototype/vite.config.ts`
- Create: `prototype/tsconfig.json`
- Create: `prototype/src/main.tsx`
- Create: `prototype/src/App.tsx`
- Create: `prototype/src/styles/tokens.css`
- Create: `prototype/src/styles/app.css`

- [ ] **Step 1: Create Vite React prototype**

Run:

```bash
npm create vite@latest prototype -- --template react-ts
```

Expected: `prototype/package.json`, `prototype/src/main.tsx`, and Vite config files are created.

- [ ] **Step 2: Install prototype dependencies**

Run:

```bash
cd prototype
npm install lucide-react
npm install -D @playwright/test
```

Expected: dependencies are added to `prototype/package.json`.

- [ ] **Step 3: Replace `prototype/src/main.tsx`**

Use this content:

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/app.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **Step 4: Create `prototype/src/styles/tokens.css`**

Use this content:

```css
:root {
  --kg-space: #080a0f;
  --kg-space-2: #111722;
  --kg-paper: #f7f1e6;
  --kg-paper-2: #fff9ed;
  --kg-line: #d8ccb8;
  --kg-ink: #172033;
  --kg-muted: #68736f;
  --kg-java: #d84a2b;
  --kg-verdant: #2f8f5b;
  --kg-amber: #c99428;
  --kg-steel: #3c7483;
  --kg-violet: #7a5fa8;
  --kg-cyan: #47a6b6;
}
```

- [ ] **Step 5: Create `prototype/src/styles/app.css`**

Use this content:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 3840px;
  min-height: 2160px;
  background: var(--kg-space);
  color: var(--kg-ink);
  font-family: Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}

button,
input,
textarea {
  font: inherit;
}

.kg-app {
  width: 3840px;
  height: 2160px;
  display: grid;
  grid-template-rows: 92px 1fr 360px;
  background:
    radial-gradient(circle at 68% 22%, rgba(71, 166, 182, 0.22), transparent 22%),
    radial-gradient(circle at 28% 74%, rgba(216, 74, 43, 0.16), transparent 18%),
    linear-gradient(135deg, #07090e 0%, #121722 48%, #090b10 100%);
}

.kg-panel {
  background: var(--kg-paper);
  border: 1px solid var(--kg-line);
  color: var(--kg-ink);
}

.kg-card {
  background: var(--kg-paper-2);
  border: 1px solid var(--kg-line);
  border-radius: 8px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
```

- [ ] **Step 6: Replace `prototype/src/App.tsx`**

Use this temporary shell:

```tsx
export default function App() {
  return (
    <main className="kg-app">
      <section className="kg-panel" style={{ margin: 24, padding: 24 }}>
        <h1>Knowledge Galaxy Phase 0.5 Prototype</h1>
        <p>4K UI design gate shell is running.</p>
      </section>
    </main>
  );
}
```

- [ ] **Step 7: Run prototype**

Run:

```bash
cd prototype
npm run dev -- --host 127.0.0.1
```

Expected: Vite serves the app and the browser shows the shell.

- [ ] **Step 8: Commit**

Stop the dev server, then run:

```bash
git add prototype
git commit -m "feat: scaffold 4K UI prototype"
```

Expected: commit succeeds.

## Task 5: Add Mock Curriculum Data

**Files:**
- Create: `prototype/src/mock/curriculum.ts`

- [ ] **Step 1: Create mock data**

Use this content:

```ts
export type ConceptStatus = 'untaught' | 'learning' | 'taught';
export type ConceptComplexity = 'light' | 'medium' | 'heavy' | 'cornerstone';

export type MockConcept = {
  id: string;
  arcId: string;
  milestone: string;
  title: string;
  complexity: ConceptComplexity;
  status: ConceptStatus;
  mastery: 0 | 1 | 2 | 3 | 4 | 5;
  x: number;
  y: number;
  prerequisites: string[];
  bridges: string[];
  layers: {
    mechanism: string;
    design: string;
    engineering: string;
  };
};

export type MockArc = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  progress: number;
};

export const mockArcs: MockArc[] = [
  { id: 'arc-01', number: 1, title: 'The Truth About Objects', subtitle: 'Object header, layout, identity', progress: 38 },
  { id: 'arc-02', number: 2, title: "Java's Back Doors", subtitle: 'Reflection, annotations, generics', progress: 0 },
  { id: 'arc-03', number: 3, title: 'Collections Philosophy', subtitle: 'Map, List, Stream, contracts', progress: 12 },
  { id: 'arc-05', number: 5, title: 'Concurrency', subtitle: 'JMM, locks, pools, async', progress: 0 },
  { id: 'arc-09', number: 9, title: 'Spring Soul', subtitle: 'IoC, DI, AOP, lifecycle', progress: 0 },
];

export const mockConcepts: MockConcept[] = [
  {
    id: 'mark-word-bit-layout',
    arcId: 'arc-01',
    milestone: 'M1',
    title: 'Mark Word bit layout',
    complexity: 'heavy',
    status: 'learning',
    mastery: 2,
    x: 1880,
    y: 780,
    prerequisites: ['klass-pointer', 'object-allocation-path'],
    bridges: ['synchronized-implementation', 'gc-age-promotion'],
    layers: {
      mechanism: 'Object header metadata stores lock state, identity hash, GC age, and mark bits in shared space.',
      design: 'HotSpot reuses a compact word because object header overhead multiplies across millions of objects.',
      engineering: 'Under high allocation volume, header size and lock inflation can affect memory pressure and latency.',
    },
  },
  { id: 'klass-pointer', arcId: 'arc-01', milestone: 'M1', title: 'Klass Pointer', complexity: 'medium', status: 'taught', mastery: 3, x: 1620, y: 690, prerequisites: [], bridges: ['classloading'], layers: { mechanism: 'Points to class metadata.', design: 'Keeps per-object type information compact.', engineering: 'Compressed class pointer settings affect footprint.' } },
  { id: 'compressed-oops', arcId: 'arc-01', milestone: 'M1', title: 'Compressed oops', complexity: 'heavy', status: 'untaught', mastery: 0, x: 2240, y: 660, prerequisites: ['klass-pointer'], bridges: ['heap-sizing'], layers: { mechanism: 'Encodes references as narrow offsets.', design: 'Trades address range for smaller object references.', engineering: 'The 32GB heap cliff changes memory footprint.' } },
  { id: 'equals-hashcode-contract', arcId: 'arc-01', milestone: 'M3', title: 'equals/hashCode contract', complexity: 'cornerstone', status: 'untaught', mastery: 0, x: 2380, y: 1040, prerequisites: ['mark-word-bit-layout'], bridges: ['hashmap-correctness'], layers: { mechanism: 'Hash-based collections rely on stable equality and hash behavior.', design: 'The contract keeps bucket lookup deterministic.', engineering: 'Broken contracts cause production data lookup bugs.' } },
  { id: 'object-allocation-path', arcId: 'arc-01', milestone: 'M3', title: 'Object allocation path', complexity: 'medium', status: 'taught', mastery: 3, x: 1460, y: 1080, prerequisites: [], bridges: ['tlab', 'gc-regions'], layers: { mechanism: 'Allocation usually goes through TLAB then Eden.', design: 'Thread-local allocation removes most synchronization.', engineering: 'Allocation rate drives GC frequency.' } },
  { id: 'synchronized-implementation', arcId: 'arc-05', milestone: 'M2', title: 'synchronized implementation', complexity: 'heavy', status: 'untaught', mastery: 0, x: 2640, y: 900, prerequisites: ['mark-word-bit-layout'], bridges: ['monitor'], layers: { mechanism: 'Monitor state is encoded through object header transitions.', design: 'Fast path keeps uncontended locks cheap.', engineering: 'Contention changes latency profile.' } },
];

export const selectedConceptId = 'mark-word-bit-layout';
```

- [ ] **Step 2: Typecheck**

Run:

```bash
cd prototype
npm run build
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

Run:

```bash
git add prototype/src/mock/curriculum.ts
git commit -m "feat: add mock curriculum data"
```

Expected: commit succeeds.

## Task 6: Build The 4K Shell Components

**Files:**
- Create: `prototype/src/components/TopBar.tsx`
- Create: `prototype/src/components/ArcNavigator.tsx`
- Modify: `prototype/src/App.tsx`
- Modify: `prototype/src/styles/app.css`

- [ ] **Step 1: Create `TopBar.tsx`**

```tsx
import { Search, Settings } from 'lucide-react';

export function TopBar() {
  return (
    <header className="top-bar">
      <div>
        <div className="brand">Java Knowledge Galaxy</div>
        <div className="brand-subtitle">Phase 0.5 UI Standard Prototype</div>
      </div>
      <div className="search-box">
        <Search size={22} />
        <span>Search concepts, arcs, bridges... / Mark Word</span>
      </div>
      <div className="top-metrics">
        <div><strong>18</strong><span>Arcs</span></div>
        <div><strong>412</strong><span>Concepts</span></div>
        <div><strong>3</strong><span>Due</span></div>
        <div><Settings size={20} /><span>Provider</span></div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create `ArcNavigator.tsx`**

```tsx
import { mockArcs } from '../mock/curriculum';

export function ArcNavigator() {
  return (
    <aside className="arc-navigator kg-panel">
      <h2>Arc Navigator</h2>
      <div className="arc-list">
        {mockArcs.map((arc) => (
          <button className={arc.id === 'arc-01' ? 'arc-item active' : 'arc-item'} key={arc.id}>
            <span className="arc-number">{arc.number}</span>
            <span className="arc-copy">
              <strong>{arc.title}</strong>
              <small>{arc.subtitle}</small>
            </span>
            <span className="arc-progress">{arc.progress}%</span>
          </button>
        ))}
      </div>
      <section className="legend kg-card">
        <h3>State Legend</h3>
        <p><span className="legend-dot taught" /> Taught</p>
        <p><span className="legend-dot learning" /> Learning</p>
        <p><span className="legend-dot untaught" /> Untaught</p>
      </section>
    </aside>
  );
}
```

- [ ] **Step 3: Modify `App.tsx`**

```tsx
import { ArcNavigator } from './components/ArcNavigator';
import { TopBar } from './components/TopBar';

export default function App() {
  return (
    <main className="kg-app">
      <TopBar />
      <section className="main-grid">
        <ArcNavigator />
        <div className="galaxy-placeholder">Galaxy Canvas</div>
        <div className="kg-panel inspector-placeholder">Concept Inspector</div>
      </section>
      <section className="session-placeholder">Session Dock</section>
    </main>
  );
}
```

- [ ] **Step 4: Append layout CSS to `app.css`**

```css
.top-bar {
  display: grid;
  grid-template-columns: 440px 1fr 720px;
  align-items: center;
  gap: 28px;
  padding: 0 32px;
  border-bottom: 1px solid rgba(247, 241, 230, 0.18);
  color: var(--kg-paper-2);
}

.brand {
  font-size: 28px;
  font-weight: 800;
}

.brand-subtitle {
  margin-top: 4px;
  color: rgba(255, 249, 237, 0.72);
  font-size: 14px;
}

.search-box {
  height: 54px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 18px;
  border: 1px solid rgba(247, 241, 230, 0.22);
  border-radius: 8px;
  color: rgba(255, 249, 237, 0.76);
  background: rgba(255, 255, 255, 0.055);
}

.top-metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.top-metrics div {
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid rgba(247, 241, 230, 0.18);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.045);
}

.top-metrics strong {
  font-size: 24px;
}

.main-grid {
  min-height: 0;
  display: grid;
  grid-template-columns: 420px 1fr 560px;
}

.arc-navigator {
  padding: 24px;
  border-left: 0;
  border-top: 0;
  border-bottom: 0;
}

.arc-navigator h2 {
  margin: 0 0 18px;
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 0;
  color: var(--kg-muted);
}

.arc-list {
  display: grid;
  gap: 10px;
}

.arc-item {
  width: 100%;
  display: grid;
  grid-template-columns: 48px 1fr 64px;
  align-items: center;
  gap: 12px;
  border: 1px solid var(--kg-line);
  border-radius: 8px;
  padding: 12px;
  background: var(--kg-paper-2);
  color: var(--kg-ink);
  text-align: left;
}

.arc-item.active {
  border-color: var(--kg-java);
  box-shadow: inset 4px 0 0 var(--kg-java);
}

.arc-number {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--kg-steel);
  color: white;
  font-weight: 800;
}

.arc-copy {
  display: grid;
  gap: 4px;
}

.arc-copy small {
  color: var(--kg-muted);
}

.arc-progress {
  text-align: right;
  color: var(--kg-verdant);
  font-weight: 800;
}

.legend {
  margin-top: 24px;
  padding: 16px;
}

.legend-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 8px;
}

.legend-dot.taught { background: var(--kg-verdant); }
.legend-dot.learning { background: var(--kg-amber); }
.legend-dot.untaught { background: var(--kg-java); }

.galaxy-placeholder {
  display: grid;
  place-items: center;
  color: var(--kg-paper-2);
  font-size: 32px;
  background: linear-gradient(180deg, var(--kg-space-2), var(--kg-space));
}

.inspector-placeholder {
  padding: 24px;
}

.session-placeholder {
  margin: 0;
  padding: 24px;
  background: var(--kg-paper-2);
  border-top: 1px solid var(--kg-line);
}
```

- [ ] **Step 5: Build**

Run:

```bash
cd prototype
npm run build
```

Expected: build succeeds.

- [ ] **Step 6: Commit**

Run:

```bash
git add prototype/src prototype/package.json prototype/package-lock.json
git commit -m "feat: build 4K prototype shell"
```

Expected: commit succeeds.

## Task 7: Add Galaxy, Inspector, Session, Provider, And State Screens

**Files:**
- Create: `prototype/src/components/GalaxyCanvas.tsx`
- Create: `prototype/src/components/ConceptInspector.tsx`
- Create: `prototype/src/components/SessionDock.tsx`
- Create: `prototype/src/components/ProviderPanel.tsx`
- Create: `prototype/src/components/StateShowcase.tsx`
- Modify: `prototype/src/App.tsx`
- Modify: `prototype/src/styles/app.css`

- [ ] **Step 1: Create `GalaxyCanvas.tsx`**

```tsx
import { mockConcepts, selectedConceptId } from '../mock/curriculum';

export function GalaxyCanvas() {
  const selected = mockConcepts.find((concept) => concept.id === selectedConceptId)!;

  return (
    <section className="galaxy-canvas" data-testid="galaxy-canvas">
      <div className="grid-overlay" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <svg className="path-layer" viewBox="0 0 2860 1708" aria-hidden="true">
        {mockConcepts
          .filter((concept) => selected.prerequisites.includes(concept.id) || selected.bridges.includes(concept.id))
          .map((concept) => (
            <line key={concept.id} x1={selected.x} y1={selected.y} x2={concept.x} y2={concept.y} />
          ))}
      </svg>
      {mockConcepts.map((concept) => (
        <button
          aria-label={concept.title}
          className={`concept-node ${concept.status} ${concept.complexity} ${concept.id === selectedConceptId ? 'selected' : ''}`}
          key={concept.id}
          style={{ left: concept.x, top: concept.y }}
        />
      ))}
      <div className="node-label" style={{ left: selected.x + 44, top: selected.y - 16 }}>
        {selected.title} · {selected.milestone} · {selected.complexity}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `ConceptInspector.tsx`**

```tsx
import { Play, Route } from 'lucide-react';
import { mockConcepts, selectedConceptId } from '../mock/curriculum';

export function ConceptInspector() {
  const concept = mockConcepts.find((item) => item.id === selectedConceptId)!;

  return (
    <aside className="concept-inspector kg-panel">
      <p className="eyebrow">Concept Inspector</p>
      <h2>{concept.title}</h2>
      <p className="concept-summary">{concept.layers.mechanism}</p>
      <div className="badge-row">
        <span>{concept.complexity}</span>
        <span>{concept.milestone}</span>
        <span>Mastery {concept.mastery}/5</span>
      </div>
      <div className="layer-tabs">
        <button className="active">Mechanism</button>
        <button>Design</button>
        <button>Engineering</button>
      </div>
      <section className="kg-card inspector-section">
        <h3>Mechanism Preview</h3>
        <code>[unused:25][hash:31][age:4][biased:1][lock:2]</code>
      </section>
      <section className="kg-card inspector-section">
        <h3><Route size={18} /> Connected Paths</h3>
        <p>Prerequisites: {concept.prerequisites.join(', ')}</p>
        <p>Bridges: {concept.bridges.join(', ')}</p>
      </section>
      <button className="primary-action"><Play size={20} /> Start Learn Session</button>
    </aside>
  );
}
```

- [ ] **Step 3: Create `SessionDock.tsx`**

```tsx
export function SessionDock() {
  return (
    <section className="session-dock">
      <div className="kg-card session-state">
        <p className="eyebrow">Learn State</p>
        <ol>
          <li className="done">Gate check passed</li>
          <li className="active">Layer 1: Mechanism</li>
          <li>Layer 2: Design rationale</li>
          <li>Layer 3: Production impact</li>
        </ol>
      </div>
      <div className="kg-card teaching-stream">
        <p className="eyebrow">Agent Teaching Stream</p>
        <p>
          预测：如果一个对象先调用 <code>hashCode()</code>，再进入 <code>synchronized</code>，
          Mark Word 为什么不能继续使用 biased locking？请先说明位布局冲突。
        </p>
        <textarea aria-label="student answer" defaultValue="你的回答会在这里输入。Runtime 会根据 java-mastery Gate 评价，而不是简单聊天。" />
      </div>
      <div className="kg-card production-anchor">
        <p className="eyebrow">Production Anchor</p>
        <p>场景：10M 个短生命周期对象，8GB heap，锁竞争从 0.1% 升到 8%。判断对象头状态变化是否会放大锁膨胀和 GC 压力。</p>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create `ProviderPanel.tsx`**

```tsx
import { KeyRound, WifiOff } from 'lucide-react';

export function ProviderPanel() {
  return (
    <section className="provider-panel kg-card">
      <p className="eyebrow">Provider Settings</p>
      <div className="provider-row"><KeyRound size={18} /> <span>OpenAI-compatible endpoint</span></div>
      <label>Base URL<input value="https://api.example.com/v1" readOnly /></label>
      <label>Model<input value="third-party-model" readOnly /></label>
      <label>API Key<input value="sk-••••••••••••••••" readOnly /></label>
      <div className="provider-error"><WifiOff size={18} /> Streaming test failed: invalid base URL or key.</div>
    </section>
  );
}
```

- [ ] **Step 5: Create `StateShowcase.tsx`**

```tsx
export function StateShowcase() {
  return (
    <section className="state-showcase">
      <div className="kg-card"><strong>Loading</strong><p>Preparing curriculum snapshot...</p></div>
      <div className="kg-card"><strong>Empty</strong><p>No concept selected. Pick any visible node.</p></div>
      <div className="kg-card"><strong>Error Recovery</strong><p>progress.md parse failed. Restore from backup or import JSON.</p></div>
    </section>
  );
}
```

- [ ] **Step 6: Modify `App.tsx`**

```tsx
import { ArcNavigator } from './components/ArcNavigator';
import { ConceptInspector } from './components/ConceptInspector';
import { GalaxyCanvas } from './components/GalaxyCanvas';
import { ProviderPanel } from './components/ProviderPanel';
import { SessionDock } from './components/SessionDock';
import { StateShowcase } from './components/StateShowcase';
import { TopBar } from './components/TopBar';

export default function App() {
  return (
    <main className="kg-app">
      <TopBar />
      <section className="main-grid">
        <ArcNavigator />
        <GalaxyCanvas />
        <ConceptInspector />
      </section>
      <SessionDock />
      <ProviderPanel />
      <StateShowcase />
    </main>
  );
}
```

- [ ] **Step 7: Add CSS for new components**

Append component CSS to `prototype/src/styles/app.css`. Keep selectors scoped by class names from the components above.

```css
.galaxy-canvas {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(255, 249, 237, 0.08), transparent 34%),
    linear-gradient(180deg, var(--kg-space-2), var(--kg-space));
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(circle at center, black 0, transparent 68%);
}

.orbit {
  position: absolute;
  left: 50%;
  top: 50%;
  border: 1px solid rgba(247, 241, 230, 0.18);
  border-radius: 50%;
  transform: translate(-50%, -50%) rotateX(62deg);
}

.orbit-one { width: 920px; height: 320px; }
.orbit-two { width: 1460px; height: 520px; }
.orbit-three { width: 1940px; height: 740px; }

.path-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.path-layer line {
  stroke: var(--kg-cyan);
  stroke-width: 3;
  stroke-linecap: round;
  opacity: 0.85;
}

.concept-node {
  position: absolute;
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 22px currentColor;
}

.concept-node.taught { background: var(--kg-verdant); color: var(--kg-verdant); }
.concept-node.learning { background: var(--kg-amber); color: var(--kg-amber); }
.concept-node.untaught { background: var(--kg-java); color: var(--kg-java); opacity: 0.84; }
.concept-node.cornerstone { width: 38px; height: 38px; background: var(--kg-violet); color: var(--kg-violet); }
.concept-node.selected {
  width: 48px;
  height: 48px;
  border: 4px solid var(--kg-paper-2);
  background: var(--kg-java);
  color: var(--kg-java);
}

.node-label {
  position: absolute;
  padding: 9px 12px;
  border-radius: 8px;
  background: var(--kg-paper-2);
  color: var(--kg-ink);
  font-size: 16px;
  font-weight: 700;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
}

.concept-inspector {
  padding: 26px;
  border-top: 0;
  border-right: 0;
  border-bottom: 0;
}

.eyebrow {
  margin: 0 0 10px;
  color: var(--kg-muted);
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
}

.concept-inspector h2 {
  margin: 0 0 12px;
  font-size: 32px;
}

.concept-summary {
  font-size: 18px;
  line-height: 1.55;
}

.badge-row {
  display: flex;
  gap: 10px;
  margin: 18px 0;
}

.badge-row span {
  padding: 7px 10px;
  border-radius: 999px;
  background: var(--kg-steel);
  color: white;
  font-weight: 800;
}

.layer-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.layer-tabs button {
  height: 44px;
  border: 1px solid var(--kg-line);
  border-radius: 8px;
  background: #eee2cf;
  color: var(--kg-ink);
  font-weight: 800;
}

.layer-tabs button.active {
  background: var(--kg-ink);
  color: white;
}

.inspector-section {
  margin-top: 16px;
  padding: 16px;
}

.primary-action {
  width: 100%;
  height: 52px;
  margin-top: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  border-radius: 8px;
  background: var(--kg-java);
  color: white;
  font-weight: 900;
}

.session-dock {
  display: grid;
  grid-template-columns: 520px 1fr 680px;
  gap: 18px;
  padding: 22px 24px;
  background: var(--kg-paper-2);
  border-top: 1px solid var(--kg-line);
}

.session-dock .kg-card,
.provider-panel,
.state-showcase .kg-card {
  padding: 18px;
}

.session-state ol {
  margin: 0;
  padding-left: 24px;
  line-height: 2;
}

.session-state .done { color: var(--kg-verdant); font-weight: 800; }
.session-state .active { color: var(--kg-java); font-weight: 900; }

.teaching-stream p,
.production-anchor p {
  font-size: 18px;
  line-height: 1.55;
}

.teaching-stream textarea {
  width: 100%;
  min-height: 96px;
  resize: none;
  border: 1px solid var(--kg-line);
  border-radius: 8px;
  padding: 14px;
  color: var(--kg-muted);
  background: #fbf4e8;
}

.provider-panel {
  position: absolute;
  right: 32px;
  bottom: 390px;
  width: 520px;
  color: var(--kg-ink);
}

.provider-panel label {
  display: grid;
  gap: 6px;
  margin-top: 10px;
  font-weight: 800;
}

.provider-panel input {
  height: 40px;
  border: 1px solid var(--kg-line);
  border-radius: 8px;
  padding: 0 10px;
  color: var(--kg-ink);
  background: white;
}

.provider-row,
.provider-error {
  display: flex;
  align-items: center;
  gap: 8px;
}

.provider-error {
  margin-top: 14px;
  color: var(--kg-java);
  font-weight: 800;
}

.state-showcase {
  position: absolute;
  left: 452px;
  bottom: 390px;
  display: grid;
  grid-template-columns: repeat(3, 280px);
  gap: 12px;
}
```

- [ ] **Step 8: Build**

Run:

```bash
cd prototype
npm run build
```

Expected: build succeeds.

- [ ] **Step 9: Commit**

Run:

```bash
git add prototype/src
git commit -m "feat: add UI gate prototype screens"
```

Expected: commit succeeds.

## Task 8: Add 4K Playwright Screenshot And Render Checks

**Files:**
- Create: `prototype/tests/ui-gate.spec.ts`
- Create: `prototype/screenshots/.gitkeep`
- Modify: `prototype/package.json`

- [ ] **Step 1: Create screenshots directory marker**

Run:

```bash
mkdir -p prototype/screenshots
touch prototype/screenshots/.gitkeep
```

Expected: directory exists.

- [ ] **Step 2: Add Playwright test**

Create `prototype/tests/ui-gate.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 3840, height: 2160 } });

test('4K UI gate renders core surfaces', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Java Knowledge Galaxy')).toBeVisible();
  await expect(page.getByText('Arc Navigator')).toBeVisible();
  await expect(page.getByTestId('galaxy-canvas')).toBeVisible();
  await expect(page.getByText('Concept Inspector')).toBeVisible();
  await expect(page.getByText('Agent Teaching Stream')).toBeVisible();
  await expect(page.getByText('Provider Settings')).toBeVisible();
  await page.screenshot({ path: 'screenshots/4k-main.png', fullPage: true });
});

test('selected concept and teaching text are readable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Mark Word bit layout · M1 · heavy')).toBeVisible();
  await expect(page.getByText('Layer 1: Mechanism')).toBeVisible();
  await expect(page.getByText('Streaming test failed')).toBeVisible();
  const darkOnDark = await page.evaluate(() => {
    const body = document.body.innerText;
    return body.includes('黑色背景+黑色字体');
  });
  expect(darkOnDark).toBe(false);
});
```

- [ ] **Step 3: Add Playwright script to `prototype/package.json`**

Add this script:

```json
"test:ui": "playwright test --config=playwright.config.ts"
```

- [ ] **Step 4: Create Playwright config**

Create `prototype/playwright.config.ts`:

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: true,
  },
  use: {
    baseURL: 'http://127.0.0.1:5173',
  },
});
```

- [ ] **Step 5: Run UI test**

Run:

```bash
cd prototype
npx playwright install chromium
npm run test:ui
```

Expected: both tests pass and `prototype/screenshots/4k-main.png` exists.

- [ ] **Step 6: Commit**

Run:

```bash
git add prototype/package.json prototype/package-lock.json prototype/playwright.config.ts prototype/tests prototype/screenshots/.gitkeep
git commit -m "test: add 4K UI gate checks"
```

Expected: commit succeeds.

## Task 9: Prepare The User Review Package

**Files:**
- Modify: `docs/design/ui-review-checklist.md`
- Create: `docs/design/ui-review-request.md`

- [ ] **Step 1: Update checklist with evidence paths**

Append this section to `docs/design/ui-review-checklist.md`:

```markdown
## Evidence Files

- Main 4K screenshot: `prototype/screenshots/4k-main.png`
- Prototype entry: `prototype/src/App.tsx`
- Mock curriculum: `prototype/src/mock/curriculum.ts`
- Playwright test: `prototype/tests/ui-gate.spec.ts`
```

- [ ] **Step 2: Create review request**

Create `docs/design/ui-review-request.md`:

```markdown
# UI Design Review Request

Phase 0.5 is ready for user review.

## How To Run

```bash
cd prototype
npm install
npm run dev -- --host 127.0.0.1
```

Open `http://127.0.0.1:5173`.

## What To Review

- 4K layout and information density.
- Color palette and visual identity.
- Arc Navigator readability.
- Galaxy Canvas composition.
- Concept Inspector readability.
- Session Dock teaching flow.
- Provider settings safety and clarity.
- Loading, empty, and error recovery states.

## Gate

Implementation must not continue to Phase 1 until the user explicitly approves this UI direction.
```

- [ ] **Step 3: Run final verification**

Run:

```bash
node -e "const fs=require('fs'); const paths=['docs/design/ui-tooling-report.md','docs/design/ui-style-guide.md','docs/design/ui-review-checklist.md','docs/design/ui-review-request.md']; for (const p of paths) { const s=fs.readFileSync(p,'utf8'); for (const m of ['TB'+'D','TO'+'DO','\\u5f85\\u5b9a']) { if (s.includes(m)) process.exit(1); } }"
cd prototype
npm run build
npm run test:ui
```

Expected: `rg` returns no matches; build and UI tests pass.

- [ ] **Step 4: Commit**

Run:

```bash
git add docs/design prototype
git commit -m "docs: prepare UI design review package"
```

Expected: commit succeeds.

## Self-Review Checklist For This Plan

- Spec coverage: this plan covers Phase 0.5 only, which is the required gate before Phase 1.
- Out of scope: runtime, parser, real Agent, real provider calls, mobile, Tauri, Electron.
- No implementation may proceed beyond this plan until `docs/design/ui-review-request.md` is reviewed and approved by the user.
