# Graph Report - Websites  (2026-12-08)

## Corpus Check
- 100 files · ~71,595 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 10, (none) 1, .xml 1)

## Summary
- 647 nodes · 1313 edges · 37 communities (28 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `97b21d15`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ping
- SEO_BASELINE.md — Phase 0 inventory and boundary audit
- profile.ts
- constants.ts
- compilerOptions
- approach.ts
- scripts
- compilerOptions
- ActivatorsSection.tsx
- prerender-safety.test.ts
- indexnow.mjs
- GUIDE.md — What the OrgDesign Playbook does and how to run it
- chart-vs-work.test.tsx
- @testing-library/react
- PROJECT_STATE.md — OrgDesign Playbook
- render.mjs
- verify-site.mjs
- Phase 6 — Answer-shaped content proposal
- App.tsx
- seo-alignment.test.ts
- React + TypeScript + Vite
- package.json
- decode
- thought-leadership.test.tsx
- tsconfig.json
- CLAUDE.md
- .claude/CLAUDE.md
- linkedin-consistency.test.ts
- DECISIONS.md
- ref_path
- ref_fs
- run_checks.sh
- FrameworkSection.tsx
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `App()` - 37 edges
2. `SECTION_IDS` - 22 edges
3. `compilerOptions` - 20 edges
4. `react` - 19 edges
5. `compilerOptions` - 18 edges
6. `@testing-library/react` - 15 edges
7. `scripts` - 15 edges
8. `LikertValue` - 14 edges
9. `DiagnosticResults` - 13 edges
10. `ResultsDashboard()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Current state (2026-11-20)` --references--> `pageFromPath()`  [INFERRED]
  PROJECT_STATE.md → src/constants.ts
- `Render-time — will crash or mismatch under prerender (must be guarded)` --references--> `loadCohort()`  [INFERRED]
  SEO_BASELINE.md → src/utils/cohort.ts
- `Render-time — will crash or mismatch under prerender (must be guarded)` --references--> `consumeFocusQuadrant()`  [INFERRED]
  SEO_BASELINE.md → src/components/FrameworkSection.tsx
- `App()` --calls--> `Questions()`  [EXTRACTED]
  src/App.tsx → src/components/Questions.tsx
- `CohortDashboardProps` --references--> `CohortMember`  [EXTRACTED]
  src/components/CohortDashboard.tsx → src/types/index.ts

## Import Cycles
- None detected.

## Communities (37 total, 9 thin omitted)

### Community 0 - "ping"
Cohesion: 0.12
Nodes (16): jobs, ping, name, on, deployment_status, workflow_dispatch, permissions, contents (+8 more)

### Community 1 - "SEO_BASELINE.md — Phase 0 inventory and boundary audit"
Cohesion: 0.09
Nodes (22): 1. Toolchain, 2. Routes / anchor sections, 3. Per-section content, and whether it is in the served HTML, 4. Boundary audit, 4a. Employer names — served surface (50 hits), 4b. Employer names — repo, not served, 4c. Schema fields the spec says to omit, 4d. Internal organisational data (+14 more)

### Community 2 - "profile.ts"
Cohesion: 0.19
Nodes (15): AboutAuthor(), MICRO_LABEL, CareerEntry, CONTENT_LAST_MODIFIED, CONTENT_LAST_MODIFIED_ISO, CredentialEntry, credentials, faqEntries (+7 more)

### Community 3 - "constants.ts"
Cohesion: 0.06
Nodes (74): CohortDashboard(), CohortDashboardProps, DIMENSIONS, ScoreCell(), statusColor, statusTint, DiagnosticSurvey(), DiagnosticSurveyProps (+66 more)

### Community 4 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection, moduleResolution (+13 more)

### Community 5 - "approach.ts"
Cohesion: 0.07
Nodes (43): Approach(), MICRO_LABEL, Differences(), KindChip(), MICRO_LABEL, YesNo(), YesNoProps, Principles() (+35 more)

### Community 6 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, build, build:nossg, dev, lint, og:render, prerender, preview (+7 more)

### Community 7 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, moduleResolution, noEmit (+11 more)

### Community 8 - "ActivatorsSection.tsx"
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

### Community 12 - "chart-vs-work.test.tsx"
Cohesion: 0.10
Nodes (23): @testing-library/react@^16.3.1, @testing-library/react, AiNativeSection(), indentClasses, MICRO_LABEL_STYLE, MoveHeading(), OVERLINE_STYLE, ChartVsWork() (+15 more)

### Community 13 - "@testing-library/react"
Cohesion: 0.23
Nodes (10): Callback, diagramPage(), page(), placeAt(), assembleTargets(), REVEAL_CARDS, REVEAL_CELLS, RevealOptions (+2 more)

### Community 14 - "PROJECT_STATE.md — OrgDesign Playbook"
Cohesion: 0.29
Nodes (6): Current state (2026-11-20), Done (chronology), How to resume, Next (open), PROJECT_STATE.md — OrgDesign Playbook, What this project is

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
Cohesion: 0.07
Nodes (46): dependencies, lucide-react@^0.562.0, react@^19.2.0, react-dom@^19.2.0, lucide-react, react, react-dom, App() (+38 more)

### Community 19 - "seo-alignment.test.ts"
Cohesion: 0.20
Nodes (11): getJsonLd(), html, LdNode, llms, nodeOfType(), playbookGraph(), playbookHtml, playbookNode() (+3 more)

### Community 20 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 21 - "package.json"
Cohesion: 0.05
Nodes (53): devDependencies, autoprefixer@^10.4.23, eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1, eslint-plugin-react-refresh@^0.4.24, globals@^16.5.0, identity-obj-proxy@^3.0.0 (+45 more)

### Community 22 - "decode"
Cohesion: 0.33
Nodes (6): chartSide, decode(), h1Of(), load(), sectionText(), teaching

### Community 23 - "thought-leadership.test.tsx"
Cohesion: 0.22
Nodes (8): graphOf(), homeNode(), html, LdNode, llms, playbookHtml, playbookNode(), ROOT

### Community 27 - "linkedin-consistency.test.ts"
Cohesion: 0.29
Nodes (5): career, html, LINKEDIN, llms, ROOT

### Community 29 - "ref_path"
Cohesion: 0.33
Nodes (3): SITE_URL, ROOT, surfaces

### Community 58 - "FrameworkSection.tsx"
Cohesion: 0.09
Nodes (36): Render-time — will crash or mismatch under prerender (must be guarded), ChangeLevers(), displayTitle(), phaseLabels, FrameworkDiagram(), pieceVars(), QuadrantSpec, quadrantSpecs (+28 more)

### Community 60 - "vercel.json"
Cohesion: 0.50
Nodes (3): cleanUrls, redirects, trailingSlash

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.tsx` to `constants.ts`, `approach.ts`, `ActivatorsSection.tsx`, `chart-vs-work.test.tsx`, `package.json`, `FrameworkSection.tsx`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `ping` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `@testing-library/react` connect `chart-vs-work.test.tsx` to `profile.ts`, `constants.ts`, `approach.ts`, `@testing-library/react`, `App.tsx`, `package.json`, `thought-leadership.test.tsx`, `FrameworkSection.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `SEO_BASELINE.md — Phase 0 inventory and boundary audit` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `playwright` connect `package.json` to `verify-site.mjs`, `render.mjs`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.058767319636884856 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._