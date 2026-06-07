# Frontend UI Design Tooling Rules

Use this document whenever a task involves frontend UI design, visual polish,
interaction design, landing pages, dashboards, product surfaces, components,
animations, or visual QA. The goal is to choose the right design tools for the
user's intent, configure only what is needed, then execute with visual evidence.

## Core Rule

Do not treat UI work as ordinary code generation. First identify the visual
intent, then select the smallest effective toolchain, then implement, inspect,
and iterate from screenshots or browser output.

## Phase 1: Analyze The User Request

Before installing or using tools, classify the task.

### Intent Classes

1. **Existing UI improvement**
   - Examples: "make this page beautiful", "fix this dashboard", "improve the
     component", "make it less generic".
   - First inspect existing app structure, design system, components, CSS,
     assets, screenshots if available, and current constraints.
   - Prefer existing project patterns over importing a new design stack.

2. **New product UI or app screen**
   - Examples: "build a CRM UI", "create a SaaS dashboard", "make a game UI".
   - Define audience, workflow, information density, primary actions, and
     emotional tone.
   - Choose a component base and one visual direction before implementation.

3. **Marketing, portfolio, brand, or landing page**
   - Examples: "make an impressive homepage", "product launch page",
     "portfolio site".
   - Prioritize brand signal, real visual assets, layout rhythm, typography,
     scroll behavior, and motion.
   - Avoid generic gradient hero sections and decorative filler.

4. **Typography-heavy or unconventional layout**
   - Examples: editorial layouts, chat interfaces, poetry-like layouts,
     kinetic text, advanced text wrapping, canvas text.
   - Consider `Pretext` for text measurement, layout, and nonstandard
     typography.

5. **Animation-heavy or immersive UI**
   - Examples: scroll storytelling, micro-interactions, animated product
     showcases, interactive hero sections.
   - Choose `Motion`, `GSAP`, `Lenis`, `Rive`, or `Three.js` based on the
     interaction model.

6. **Design-to-code workflow**
   - Examples: "implement this Figma", "match this mockup", "use this design".
   - Prefer Figma MCP or exported design data before guessing layout.
   - Preserve spacing, hierarchy, colors, typography, and interaction states.

7. **Visual QA or design review**
   - Examples: "check whether it looks good", "review the UI", "fix visual
     issues".
   - Use browser screenshots, accessibility checks, responsive checks, and
     visual linting.

### Required Clarifications

Ask only when the answer cannot be inferred safely:

- Target user and product context.
- Desired tone: utilitarian, premium, playful, editorial, cinematic, technical,
  calm, dense, expressive, etc.
- Framework and styling stack if not discoverable from the repo.
- Whether external packages may be installed.
- Whether design should prioritize speed, uniqueness, fidelity, or maintainable
  component structure.

## Phase 2: Select Tools

Use tools by role. Do not install everything by default.

### Taste And Direction

Use when the output must avoid generic AI UI:

- **Taste Skill**: use for high-level taste rules, anti-patterns, and design
  direction with Codex, Claude Code, Cursor, or similar agents.
- **Anthropic frontend-design skill**: use in Claude Code when distinctive,
  production-grade frontend guidance is needed.
- **TypeUI**: use when the project needs a reusable design system, layout
  prompts, style direction, or component prompt pack.

Selection rule:

- If the user says "beautiful", "stunning", "premium", "non-generic",
  "break convention", or "taste", enable a taste layer first.
- If the project needs durable design rules, create or update a local design
  guide before editing components.

### Component Sources

Use when building UI quickly from reliable parts:

- **shadcn/ui**: default for React apps that should own component source code.
- **HyperUI**: good for Tailwind sections and quick copy-in layouts.
- **Origin UI**: good for shadcn-compatible component ideas and variants.
- **Magic UI / Aceternity UI / ReUI**: use for visually expressive landing
  pages, animated sections, premium blocks, and showcase surfaces.

Selection rule:

- For apps and dashboards, start with `shadcn/ui` or existing components.
- For landing pages, use `HyperUI`, `Magic UI`, `Aceternity UI`, or custom
  composition.
- For production maintainability, copy source into the project and adapt it
  instead of depending on opaque snippets.

### Typography And Layout Engines

Use when CSS alone would lead to brittle text behavior:

- **Pretext**: text measurement, line breaking, collision-aware text, canvas or
  SVG text layouts, advanced chat bubbles, nonstandard editorial composition.

Selection rule:

- Use `Pretext` for unconventional text layout or visual typography.
- Do not use it for ordinary headings, paragraphs, or simple responsive text.

### Motion And Interaction

Use when motion is part of the experience:

- **Motion**: default for React UI micro-interactions and component animation.
- **GSAP**: use for complex animation timelines, scroll storytelling, or
  cinematic landing pages.
- **Lenis**: use for smooth scroll experiences when the design depends on scroll
  feel.
- **Rive**: use for interactive animated assets.
- **Three.js**: use for 3D scenes, immersive product visualization, or games.

Selection rule:

- Use the smallest animation library that can express the interaction.
- Motion must support the task, not distract from workflow clarity.
- Verify animations in the browser, not only by reading code.

### Design Input And MCP Tools

Use when external design context exists or should be generated:

- **Figma MCP**: inspect or implement Figma designs with agent-readable design
  context.
- **21st.dev Magic MCP**: generate polished UI variants and component ideas.
- **Google Stitch or similar design generation tools**: use for ideation or
  high-fidelity mockups before code, when available.

Selection rule:

- If the user provides a Figma/design link, use design extraction before
  writing UI.
- If the user asks for multiple visual options, generate variants first, then
  implement the chosen one.

### Visual QA

Use before claiming UI work is complete:

- **Playwright**: browser rendering, screenshots, responsive checks, interaction
  checks.
- **Deslint**: design token drift, arbitrary colors, spacing issues,
  accessibility and visual consistency checks when available.
- **RenderLens / frontend-visualqa / browser screenshot tools**: use when the
  environment has a visual inspection tool configured.

Selection rule:

- Every meaningful UI change needs screenshot-based verification.
- Responsive surfaces need at least desktop and mobile checks.
- Canvas, 3D, and animation-heavy work need explicit nonblank/render checks.

## Phase 3: Configure Tools

Configuration must be local, minimal, and reversible.

### Before Installing

1. Inspect the project:
   - package manager lockfiles.
   - framework.
   - styling stack.
   - component directories.
   - existing design tokens.
   - test and dev scripts.
2. Check whether the required tool is already installed.
3. Confirm with the user before adding major dependencies or MCP servers when
   the request did not already imply installation.
4. If package names, install commands, or APIs may have changed, verify current
   official documentation before installing.

### Recommended Setup Patterns

#### Taste Skill

Use when agent-level design judgment is needed.

```bash
npx skills add https://github.com/Leonxlnx/taste-skill
```

Then instruct the agent to apply the skill before UI design work.

#### TypeUI

Use when a project needs a local design rule layer.

```bash
npx typeui.sh pull codex
```

Keep generated design rules under version control if they affect future agent
behavior.

#### shadcn/ui

Use for React component ownership.

```bash
npx shadcn@latest init
npx shadcn@latest add button card dialog dropdown-menu tabs input textarea
```

Only add components needed for the task.

#### Pretext

Use only for advanced text layout.

```bash
npm install @chenglou/pretext
```

Integrate behind a focused helper or component so ordinary UI does not depend on
it accidentally.

#### Motion

Use for React animation.

```bash
npm install motion
```

Keep animation definitions close to the component unless reused across multiple
surfaces.

#### GSAP / Lenis / Rive / Three.js

Use only when required by interaction scope.

```bash
npm install gsap
npm install lenis
npm install @rive-app/react-canvas
npm install three
```

Add one at a time, with a concrete reason for each.

#### Deslint

Use for visual and design-system linting when available.

```bash
npx @deslint/mcp install
```

Prefer project-specific design tokens over global arbitrary styles.

#### Playwright

Use for screenshot and interaction verification.

```bash
npm install -D @playwright/test
npx playwright install
```

If the repo already has Playwright or browser tooling, reuse it.

## Phase 4: Execute The UI Task

Follow this loop.

### 1. Establish The Design Direction

Write a short internal direction before editing:

- Product type.
- Target user.
- Primary workflow.
- Desired tone.
- Layout model.
- Component base.
- Motion level.
- Asset strategy.
- Visual risks to avoid.

For larger work, create or update a local design note before implementation.

### 2. Implement In Small Slices

Work in visible vertical slices:

1. Layout and information hierarchy.
2. Component structure and states.
3. Styling, tokens, and responsive behavior.
4. Assets and icons.
5. Motion and transitions.
6. Empty, loading, error, hover, focus, and disabled states.

Avoid broad rewrites unless the existing UI structure prevents the requested
result.

### 3. Use Assets Deliberately

- Use real or generated bitmap assets when a page needs visual impact.
- Use icons for tools and commands where a familiar symbol exists.
- Do not use decorative gradients, abstract blobs, or generic illustrations as
  substitutes for product or domain-specific visuals.
- Keep images inspectable when the user needs to evaluate the real product,
  place, object, or gameplay state.

### 4. Enforce Layout Quality

Before visual QA, check:

- Text does not overflow buttons, cards, nav, or panels.
- Responsive layout has stable dimensions for boards, grids, tiles, toolbars,
  counters, and canvases.
- Cards are not nested inside cards.
- Page sections are not styled as floating cards unless the UI is genuinely a
  framed tool.
- Color palette is not a one-note theme unless the brand explicitly requires it.
- Hero sections show the actual product, place, object, person, or experience.
- Buttons, tabs, menus, controls, and form fields use familiar interaction
  patterns.

### 5. Verify In Browser

Run the app and inspect it visually.

Minimum checks:

- Desktop screenshot.
- Mobile screenshot.
- No obvious overlap or clipping.
- Primary workflow is usable.
- Hover/focus/active states are coherent.
- Build, lint, or test command passes when available.

Additional checks:

- For 3D/canvas: verify the canvas is nonblank and correctly framed.
- For animation: verify motion runs and does not block usability.
- For Figma implementation: compare screenshot against source design.
- For accessibility-sensitive UI: check keyboard navigation and labels.

### 6. Iterate From Evidence

If screenshots reveal issues, fix them before reporting completion. Do not
declare a UI task done from code inspection alone.

## Tool Choice Cheatsheet

| User request signal | Primary tools | Notes |
| --- | --- | --- |
| "make it beautiful" | Taste Skill, TypeUI, screenshots | Define taste direction before code. |
| "dashboard/admin/SaaS" | shadcn/ui, existing design tokens, Playwright | Prioritize density, scanability, and workflow clarity. |
| "landing page/portfolio/launch" | Taste Skill, HyperUI, Magic UI, Aceternity, Motion/GSAP | Use real visual assets and strong hierarchy. |
| "break convention" | Taste Skill, Pretext, custom layout, Motion/GSAP | Keep usability intact while changing composition. |
| "match Figma" | Figma MCP, Playwright screenshots | Extract design context before implementation. |
| "animated/immersive" | Motion, GSAP, Lenis, Rive, Three.js | Pick based on motion complexity. |
| "typography/text layout" | Pretext, CSS typography, screenshots | Use only when CSS layout is insufficient. |
| "review UI" | Playwright, Deslint, screenshots | Findings must reference visible issues. |

## Completion Criteria

A frontend UI task is complete only when:

- The selected toolchain matches the user's intent.
- New tools were configured intentionally and minimally.
- The implementation follows existing project conventions where applicable.
- Responsive screenshots or equivalent visual evidence were checked.
- Build/lint/test commands were run when available.
- Any unverified risk is clearly reported to the user.

## Anti-Patterns

Avoid these unless explicitly requested:

- Installing a full UI stack before understanding the task.
- Using a landing-page composition for operational software.
- Relying on purple/blue gradients, glass cards, abstract blobs, or generic
  illustrations as the main design idea.
- Creating a marketing page when the user asked for a usable app or tool.
- Adding animation libraries for simple hover effects.
- Hand-rolling complex 3D, physics, parsing, or game logic when proven
  libraries exist.
- Reporting completion without a rendered screenshot or browser check.
