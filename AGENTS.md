# AGENTS.md: how to use and change the Quiet Agentic Design System

Read this first. It is the entry point for people and AI agents.

## What this is
React components, icons and tokens coded from Omar's Figma design system (file `wBEY4b6FJEwgzlgqR4PZSp`). Figma is the source of truth.

## Rules
1. **Tokens only.** No hex, rgb, px/rem or Tailwind `[arbitrary]` values in `src/components`. `npm run lint` fails on them. A real exception gets a `raw-value-ok` comment and a reason.
2. **Names match Figma.** Variable `surface/canvas` → CSS `--surface-canvas` → Tailwind `bg-surface-canvas`. Spacing keys are pixels: `p-12` is 12px, not 48px.
3. **Props match Figma.** A Figma property `Variant` is the prop `variant`, with the same option names. Hover, focus and pressed are CSS states, never props. Slots are `children` or named props.
4. **Modes.** Every component must work in 3 brands (`data-brand="mono|blue|forest"`), 2 themes (`data-theme="light|dark"`) and 3 densities (`data-density="compact|default|comfortable"`). Set them on `<html>` or any wrapper.
5. **Gaps are NewParts.** If Figma hardcodes a value, add it under `newPart` in `tokens/tokens.json` and list it in `docs/newpart.md`. Don't invent a token silently.
6. **Every component has:** the component, a test file (behaviour + axe), a stories file (Playground + AllVariants) and a docs contract in the story (`What it is`, `Use for`, `Never`, `Checks`).

## Where things live
| Path | What |
| --- | --- |
| `tokens/tokens.json` | Token source (from Figma variables, text and effect styles) |
| `scripts/build-tokens.mjs` | Builds `src/styles/tokens.css` and `tailwind-theme.css` |
| `icons/figma-export.tsv` | The 78 icon paths from Figma; `npm run icons` rebuilds `src/icons` |
| `src/components/<name>/` | Component, test, stories |
| `src/patterns/` | Storybook pages that show components working together (e.g. Agent chat). Copy these when building a screen |
| `docs/` | Rules, decision map, NewPart list, contrast findings |

## Docs for tools outside the repo
`npm run build-storybook` also writes `llms.txt`, `llms-full.txt`, `components.json` and `md/` pages into the Storybook site (`scripts/build-ai-docs.mjs`). They come from this file, `docs/*.md` and each story's contract, so keep the contract labels exact: `What it is`, `Use for`, `Never`, `Checks`. A test fails if a component page misses one.

## Read next
- `docs/rules.md`: the testable rules (values, scale, sizes, a11y).
- `docs/decision-map.md`: which component to use for which job.
- `docs/newpart.md`: values Figma hardcodes, kept as NewPart tokens.
- The docs contract in each component's stories file: what it is, use for, never, checks.
- `CHANGELOG.md`: what changed in each version.

## Checks before a PR
`npm run check` (lint, typecheck, tests incl. axe and token contrast, build) and `npm run build-storybook`. CI runs the same.

## Versions
Semantic versioning. 1.0.0 was the first release with all 86 Figma components. Fixes bump the patch, new components or props bump the minor, breaking changes to a component's props bump the major. Bump `package.json` and add a `CHANGELOG.md` entry in the PR; merging to `main` tags `vX.Y.Z` and publishes a GitHub Release.

## Branches and commits
One branch per change: `feat/…`, `fix/…`, `chore/…`, `docs/…`. Conventional commit messages. Every PR needs green CI before merge.
