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
| `docs/` | Contrast findings, NewPart list |

## Decision map
| You need | Use |
| --- | --- |
| The main action | `Button variant="primary"` (one per view) |
| A destructive action | `Button variant="danger"`, confirmed with `Dialog kind="confirm"` |
| An icon-only action | `IconButton` with a `label` |
| Text entry | `Input` with a label |
| A status word | `Badge` |
| Group a topic | `Card` |
| A focused task on top of the page | `Dialog` |

## Checks before a PR
`npm run check` (lint, typecheck, tests incl. axe and token contrast, build) and `npm run build-storybook`. CI runs the same.
