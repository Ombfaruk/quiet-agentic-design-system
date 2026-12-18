# Rules (testable)

Each rule has a check. CI fails when one breaks.

| # | Rule | Check |
|---|---|---|
| 1 | No hex, rgb, px/rem/em or `[arbitrary]` values in `src/components` | `npm run lint` (scripts/check-raw-values.mjs) |
| 2 | Colours, spacing, radius, type and shadows come from tokens named like Figma variables | Raw-value check + review |
| 3 | Spacing keys are pixels on this scale: 0 2 4 6 8 10 12 14 16 18 20 24 28 32 36 40 44 48 56 64 80 | Off-scale values must be a NewPart token |
| 4 | Control heights by density (compact / default / comfortable): xs 20/24/28, sm 24/28/32, md 28/32/36, lg 32/36/40, xl 36/40/44 | `tokens/tokens.json` |
| 5 | Icons: 16 in md controls, 14 in sm controls and chips, 12 inside 16–18 boxes | Review |
| 6 | Every interactive element has a visible focus style: `shadow-focus-default` (or `shadow-focus-critical` on error) | axe + review |
| 7 | Every component passes axe with no violations, in tests and in Storybook (`a11y: { test: 'error' }`) | `npm test`, Storybook a11y |
| 8 | Text on its background is at least 4.5:1 in 3 brands × 2 themes; known Figma gaps are listed in `docs/contrast-findings.md` | `src/test/contrast.test.ts` |
| 9 | Hover, focus, pressed and open are CSS states, never props | Review |
| 10 | Prop names and options match Figma properties; Figma `Style` becomes `look` | Review |
| 11 | Each component ships with a test (behaviour + axe), stories (Playground + AllVariants) and a docs contract under 2 KB | Review |
| 12 | Motion respects reduced motion (`motion-reduce:animate-none`) | Review |
| 13 | A value Figma hardcodes becomes a `newPart` token and a row in `docs/newpart.md` | Review |
