# Changelog

All notable changes to the Quiet Agentic Design System. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/). 1.0.0 is the first release with all 86 Figma components coded.

## [1.3.3] - 2026-12-31

### Added
- MIT license (`LICENSE`), copyright Omar Faruk, so anyone can use, change and ship the system.
- `THIRD-PARTY-NOTICES.md` with the Hugeicons MIT notice for the icons, plus notes on fonts and dependencies. It ships in the npm package.
- `license`, `author`, `homepage`, `repository`, `bugs` and `keywords` in package.json.

### Changed
- package.json is no longer marked `private`, so it can be published to npm later. Nothing is published by this change.

## [1.3.2] - 2026-12-19

### Fixed
- Showcase shows the context meter card on its own, not inside another card.

## [1.3.1] - 2026-12-19

### Fixed
- Tool call group stays as wide as its text when collapsed inside a column, instead of stretching across it.
- Showcase lays its cards out in three columns (the theme has no breakpoints, so the responsive classes did nothing) and the weekly trigger no longer reads "Every Every Monday".

## [1.3.0] - 2026-12-19

### Added
- Showcase page, right after Introduction: one story (a made-up company's renewals agent) told in cards with real words. It covers asking and answering with tool calls and sources, the agent's question, an approval, a plan, the context meter in the composer, code, file upload, an approvals list, agent budget, an agents table and a weekly workflow.

## [1.2.0] - 2026-12-19

### Added
- 5 agentic components, designed in Figma first (AI page) and coded with tests, axe and contracts: `ContextMeter` (context window use, tokens and cost; warning from 75%, full with a way out), `ToolCall` and `ToolCallGroup` (what the agent ran, with an approval state that asks before a risky call), `AgentQuestion` (the agent stops and asks; number keys pick, Enter continues), `CodeBlock` (copy, line numbers, syntax colours from tokens, collapses long code) and `DropZone` (drop or browse, names any file it turns away).
- NewPart tokens `context-meter/width` (288), `tool-call/width` (520), `agent-question/width` (560).
- Decision map rows for the new components.

## [1.1.0] - 2026-12-19

### Added
- Docs that AI tools can read from the Storybook site: `llms.txt` (index), `llms-full.txt` (all docs in one file), `components.json` (manifest of every component with its import line, Figma name, props and contract) and one markdown page per component and doc under `md/`.
- `scripts/build-ai-docs.mjs` builds them from AGENTS.md, `docs/*.md`, each story's contract and each component's props. `npm run build-storybook` runs it. A test fails if a component page misses What it is, Use for, Never or Checks.
- "For AI agents" page lists the new files.

## [1.0.3] - 2026-12-19

### Changed
- Reverted 1.0.2 at Omar's request, in Figma and in code. `text/tertiary` is neutral/500 again in both modes, and the 13 text/tertiary contrast pairs are back on the known list in docs/contrast-findings.md. In Figma the dark sidebar's hover and selected layer is a solid layer again; the code keeps its 10% and 15% overlay as in 1.0.1.

## [1.0.2] - 2026-12-19

### Fixed
- `text/tertiary` is one step stronger, in Figma and in code: neutral/600 in light mode, neutral/400 in dark mode. All 13 text/tertiary pairs that missed WCAG AA now pass (lowest 5.2:1).
- Figma: the dark sidebar's hover and selected layer (Nav item, Icon rail item) is now 10% and 15% white, as the code already did.

## [1.0.1] - 2026-12-18

### Fixed
- Node card takes a `titleAs` prop for its heading level, and Patterns/Workflow builder uses it so headings go in order (axe heading-order).

## [1.0.0] - 2026-12-18

All 86 Figma components are now coded. This is the first complete release.

### Added
- 6 Workflow components: Trigger pill, Combinator, Condition row, Condition block, Node card, Connector. Each has tests with axe and a Storybook page under Components/Workflow.
- Patterns/Workflow builder: a tool Page header and a vertical flow of Node cards with Connectors and the selected step's rules.
- NewPart token `node-card/width` (320).

### Changed
- Versioning policy: from here on, breaking prop changes bump the major version (see AGENTS.md).
- package-lock.json now carries the package version.

## [0.7.1] - 2026-12-18

### Fixed
- Source chip: the link's name now includes its visible number and domain, so voice control users can say what they see (axe label-content-name-mismatch).
- Plan and File row: the progress bar now fills the available width, as in Figma. Progress bar has a new `fill` prop for this.

## [0.7.0] - 2026-12-18

### Added
- 10 AI components: Message actions, Source chip, User message, AI message, Reasoning step, Plan, Suggestion row, Prompt chip, Artifact card, Composer. Each has tests with axe and a Storybook page under Components/AI.
- First Patterns page, Patterns/Agent chat: one full agent turn and an empty start page built only from library components.
- NewPart tokens for message, composer, artifact card and prompt chip widths, and `composer/max-height`.

## [0.6.0] - 2026-12-18

### Added
- 8 Data components: Table header cell, Table cell, Table row, List row, Group header, Kanban card, Kanban column, File row, plus a small Table helper. Each has tests with axe and a Storybook page under Components/Data.
- Sortable table headings set aria-sort; Table row shows selection with its checkbox; Group header toggles its rows with aria-expanded.
- NewPart tokens `kanban/column-width` (288) and `file-chip/width` (240).

## [0.5.0] - 2026-12-18

### Added
- 9 Navigation components: Nav item, Nav group label, Workspace switcher, Icon rail item, Tab, Tab bar, Breadcrumb, Pagination, Page header. Each has tests with axe and a Storybook page under Components/Navigation.
- Tab bar handles arrow keys, Home and End, skips disabled tabs and links tabs to their panels through idBase.
- NewPart token `nav/width` (232).

## [0.4.1] - 2026-12-18

### Fixed
- Tooltip "All kinds" story: the three tooltips no longer overlap.

## [0.4.0] - 2026-12-18

### Added
- 9 Containers components: Callout, System bar, Toast, Tooltip, Menu item, Menu (with MenuDivider and MenuGroupLabel), Popover, Drawer, Command palette. Each has tests with axe and a Storybook page under Components/Containers. Card and Dialog shipped earlier, so the Containers page is now complete.
- Menu and Popover handle their own open state from a trigger: aria-expanded, arrow keys, Escape, outside click and focus return.
- NewPart tokens for overlay widths (tooltip, toast, menu, popover, drawer, command palette), `tooltip/height` and `command-palette/search-height`.

## [0.3.1] - 2026-12-18

### Fixed
- The token contrast test now covers the text-on-background pairs the Display components use. It records where `text/tertiary` falls under WCAG AA in the Figma variables (canvas, tinted tile, card, hovered row); see `docs/contrast-findings.md` for the Figma fix.

## [0.3.0] - 2026-12-18

### Added
- 14 Display components: Tag, Count chip, Priority icon, Progress bar, Progress segmented, Progress ring, Step, Stepper, Metric, Stat tile, Property row, Timeline item, Empty state, Legend item. Each has tests with axe and a Storybook page under Components/Display.
- NewPart tokens `property-row/label-width` (120) and `progress/width` (240).

## [0.2.3] - 2026-12-18

### Fixed
- Tables on the Introduction, Getting started and For AI agents pages now render as tables instead of raw pipes.

## [0.2.2] - 2026-12-18

### Fixed
- Syntax error in `.storybook/preview.tsx` left by 0.2.1, which stopped the Storybook deploy. Use 0.2.2 instead of 0.2.1.

## [0.2.1] - 2026-12-18

### Fixed
- Storybook sidebar now follows the set order (Introduction first, then Foundations and Components by Figma category). Storybook 11 reads sorting from `main.ts`.

## [0.2.0] - 2026-12-18

### Added
- Actions: Split button, Segmented control, Filter chip.
- Inputs: Search, Select, Textarea, Checkbox, Radio, Switch, Choice row, Field, Slider, Choice card, Multi-value input.
- Storybook structure: Introduction, Getting started, For AI agents, Changelog, Foundations, and Components grouped by Figma category (Base, Actions, Inputs, Containers).
- Agent docs: `docs/rules.md` (testable values) and `docs/decision-map.md` (pick a component by job).
- Versioning: this changelog, the version in the Storybook header, and a release workflow that tags each version on `main`.
- NewPart token `multi-value/token-height`.

## [0.1.0] - 2026-12-18

### Added
- Tokens from Figma variables, text and effect styles: 3 brands, 2 themes, 3 densities.
- 78 icons.
- Components: Button, Icon button, Input, Badge, Card, Dialog, Avatar, Avatar group, Icon tile, Status dot, Keycap, Divider, Spinner, Skeleton, Logo mark.
- CI (lint, raw-value check, typecheck, tests with axe, build, Storybook build) and Storybook on GitHub Pages.

### Fixed
- Avatar group overlap tokens now carry px units.

[1.3.3]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v1.3.2...v1.3.3
[1.0.3]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.7.1...v1.0.0
[0.7.1]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.2.3...v0.3.0
[0.2.3]: https://github.com/Ombfaruk/quiet-agentic-design-system/compare/v0.2.2...v0.2.3
[0.2.2]: https://github.com/Ombfaruk/quiet-agentic-design-system/releases/tag/v0.2.2
[0.2.1]: https://github.com/Ombfaruk/quiet-agentic-design-system/releases/tag/v0.2.1
[0.2.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/releases/tag/v0.2.0
[0.1.0]: https://github.com/Ombfaruk/quiet-agentic-design-system/releases/tag/v0.1.0
