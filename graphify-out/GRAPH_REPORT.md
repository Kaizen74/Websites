# Graph Report - Websites  (2026-12-08)

## Corpus Check
- 98 files · ~68,275 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 10, (none) 1, .xml 1)

## Summary
- 630 nodes · 1270 edges · 44 communities (27 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b5062b9b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ping
- AiNativeSection.tsx
- profile.ts
- constants.ts
- compilerOptions
- approach.ts
- scripts
- compilerOptions
- App.tsx
- prerender-safety.test.ts
- indexnow.mjs
- GUIDE.md — What the OrgDesign Playbook does and how to run it
- devDependencies
- @testing-library/react
- PROJECT_STATE.md — OrgDesign Playbook
- render.mjs
- verify-site.mjs
- Phase 6 — Answer-shaped content proposal
- App.tsx
- cohort.ts
- React + TypeScript + Vite
- eslint.config.js
- decode
- package.json
- tsconfig.json
- CLAUDE.md
- .claude/CLAUDE.md
- react-dom
- DECISIONS.md
- @testing-library/jest-dom
- jest-environment-jsdom@^30.2.0
- playwright
- postcss@^8.5.6
- @testing-library/user-event@^14.6.1
- ts-jest@^29.4.6
- @types/node@^24.10.1
- typescript@~5.9.3
- @vitejs/plugin-react
- run_checks.sh
- SEO_BASELINE.md — Phase 0 inventory and boundary audit
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `App()` - 36 edges
2. `SECTION_IDS` - 22 edges
3. `compilerOptions` - 20 edges
4. `compilerOptions` - 18 edges
5. `react` - 17 edges
6. `scripts` - 15 edges
7. `LikertValue` - 14 edges
8. `@testing-library/react` - 14 edges
9. `DiagnosticResults` - 13 edges
10. `ResultsDashboard()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Render-time — will crash or mismatch under prerender (must be guarded)` --references--> `consumeFocusQuadrant()`  [INFERRED]
  SEO_BASELINE.md → src/components/FrameworkSection.tsx
- `Render-time — will crash or mismatch under prerender (must be guarded)` --references--> `loadCohort()`  [INFERRED]
  SEO_BASELINE.md → src/utils/cohort.ts
- `Current state (2026-11-20)` --references--> `pageFromPath()`  [INFERRED]
  PROJECT_STATE.md → src/constants.ts
- `App()` --calls--> `AboutAuthor()`  [EXTRACTED]
  src/App.tsx → src/components/AboutAuthor.tsx
- `App()` --calls--> `ActivatorsSection()`  [EXTRACTED]
  src/App.tsx → src/components/ActivatorsSection.tsx

## Import Cycles
- None detected.

## Communities (44 total, 17 thin omitted)

### Community 0 - "ping"
Cohesion: 0.12
Nodes (16): jobs, ping, name, on, deployment_status, workflow_dispatch, permissions, contents (+8 more)

### Community 1 - "AiNativeSection.tsx"
Cohesion: 0.23
Nodes (12): AiNativeSection(), indentClasses, MICRO_LABEL_STYLE, MoveHeading(), OVERLINE_STYLE, aiLevels, descentSteps, scoringZones (+4 more)

### Community 2 - "profile.ts"
Cohesion: 0.05
Nodes (47): nodeModulesSize, AboutAuthor(), MICRO_LABEL, MonogramSeal(), Signature(), SiteFooter(), career, CareerEntry (+39 more)

### Community 3 - "constants.ts"
Cohesion: 0.06
Nodes (73): DiagnosticSurvey(), DiagnosticSurveyProps, dimensionColor, DimensionChart(), DimensionChartProps, fillColor, ExportButton(), ExportButtonProps (+65 more)

### Community 4 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 5 - "approach.ts"
Cohesion: 0.07
Nodes (44): Approach(), MICRO_LABEL, Differences(), KindChip(), MICRO_LABEL, YesNo(), YesNoProps, Principles() (+36 more)

### Community 6 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, build:nossg, dev, lint, og:render, prerender, preview (+7 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 8 - "App.tsx"
Cohesion: 0.27
Nodes (8): ActivatorCard(), ActivatorCardProps, SignalColumn(), SignalColumnProps, ActivatorsSection(), ActivatorsSectionProps, activators, Activator

### Community 9 - "prerender-safety.test.ts"
Cohesion: 0.20
Nodes (8): app, entryServer, footer, framework, main, pkg, prerender, ROOT

### Community 10 - "indexnow.mjs"
Cohesion: 0.18
Nodes (9): args, key, keyFile, MEANING, offHost, payload, ROOT, sitemap (+1 more)

### Community 11 - "GUIDE.md — What the OrgDesign Playbook does and how to run it"
Cohesion: 0.18
Nodes (10): Being found by Google and AI assistants, Cohort mode (comparing a team's answers), Earlier changes (2026-07-08), Earlier changes (2026-08-13), GUIDE.md — What ericyim.sg does and how to run it, How to change the LinkedIn preview image, How to check nothing is broken, How to run it on your computer (+2 more)

### Community 12 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, autoprefixer@^10.4.23, jest@^30.2.0, @tailwindcss/postcss@^4.1.18, @types/jest@^30.0.0, @types/react-dom@^19.2.3, vite@^7.2.4, autoprefixer (+5 more)

### Community 13 - "@testing-library/react"
Cohesion: 0.21
Nodes (10): @testing-library/react@^16.3.1, @testing-library/react, Callback, page(), placeAt(), REVEAL_CARDS, REVEAL_CELLS, RevealOptions (+2 more)

### Community 14 - "PROJECT_STATE.md — OrgDesign Playbook"
Cohesion: 0.33
Nodes (5): Done (chronology), How to resume, Next (open), PROJECT_STATE.md — OrgDesign Playbook, What this project is

### Community 15 - "render.mjs"
Cohesion: 0.13
Nodes (10): candidates, executablePath, HTML, missing, need, OUT, DIST, PAGES (+2 more)

### Community 16 - "verify-site.mjs"
Cohesion: 0.08
Nodes (19): DIST, exe, failed, guards, home, KEEP, llms, locs (+11 more)

### Community 17 - "Phase 6 — Answer-shaped content proposal"
Cohesion: 0.22
Nodes (8): Decision log, Deliberately unchanged, How to approve, Phase 6 — Answer-shaped content proposal, Points to weigh on specific rows, The proposal, What approval touches, Why do this

### Community 18 - "App.tsx"
Cohesion: 0.09
Nodes (34): ChangeLevers(), displayTitle(), phaseLabels, Connect(), Header(), NavItem, navItems, QuadrantMark() (+26 more)

### Community 19 - "cohort.ts"
Cohesion: 0.10
Nodes (38): Current state (2026-11-20), react, App(), AppProps, AppView, CohortDashboard(), CohortDashboardProps, DIMENSIONS (+30 more)

### Community 20 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 21 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1, eslint-plugin-react-refresh@^0.4.24, globals@^16.5.0, typescript-eslint@^8.46.4, eslint, @eslint/js (+4 more)

### Community 22 - "decode"
Cohesion: 0.40
Nodes (5): decode(), h1Of(), load(), sectionText(), teaching

### Community 23 - "package.json"
Cohesion: 0.18
Nodes (10): identity-obj-proxy@^3.0.0, tailwindcss@^4.1.18, @types/react@^19.2.5, name, private, type, version, identity-obj-proxy (+2 more)

### Community 27 - "react-dom"
Cohesion: 0.33
Nodes (6): dependencies, lucide-react@^0.562.0, react@^19.2.0, react-dom@^19.2.0, lucide-react, react-dom

### Community 58 - "SEO_BASELINE.md — Phase 0 inventory and boundary audit"
Cohesion: 0.08
Nodes (23): 1. Toolchain, 2. Routes / anchor sections, 3. Per-section content, and whether it is in the served HTML, 4. Boundary audit, 4a. Employer names — served surface (50 hits), 4b. Employer names — repo, not served, 4c. Schema fields the spec says to omit, 4d. Internal organisational data (+15 more)

### Community 60 - "vercel.json"
Cohesion: 0.50
Nodes (3): cleanUrls, redirects, trailingSlash

## Knowledge Gaps
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@testing-library/react` connect `@testing-library/react` to `AiNativeSection.tsx`, `profile.ts`, `constants.ts`, `approach.ts`, `App.tsx`, `cohort.ts`, `package.json`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `ping` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cohort.ts` to `constants.ts`, `approach.ts`, `App.tsx`, `App.tsx`, `package.json`, `react-dom`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `profile.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05268065268065268 - nodes in this community are weakly interconnected._
- **Why does `playwright` connect `playwright` to `verify-site.mjs`, `render.mjs`, `package.json`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05745614035087719 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._