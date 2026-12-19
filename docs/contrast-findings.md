# Contrast findings (Figma variables)

The contrast test (`src/test/contrast.test.ts`) checks every text-on-background pair the components use, in 3 brands × light/dark. These pairs are below WCAG AA (4.5:1 for small text) **in the Figma variables themselves**. The code keeps Figma's values; fix them in Figma, re-export the tokens, then delete the pair from `known` in the test.

| Pair | Light | Dark |
| --- | --- | --- |
| `status/lime/on-solid` on `status/lime/solid` | 11.5 | **2.0** |
| `status/caution/on-solid` on `status/caution/solid` | 10.4 | **2.1** |
| `status/success/on-solid` on `status/success/solid` | **3.3** | **2.3** |
| `status/cyan/on-solid` on `status/cyan/solid` | **3.7** | **2.4** |
| `status/teal/on-solid` on `status/teal/solid` | **3.7** | **2.5** |
| `status/warning/on-solid` on `status/warning/solid` | **3.6** | **2.8** |
| `status/magenta/on-solid` on `status/magenta/solid` | 4.6 | **3.5** |
| `status/info/on-solid` on `status/info/solid` | 5.2 | **3.7** |
| `status/critical/on-solid` on `status/critical/solid` | 4.8 | **3.8** |
| `interactive/on-danger` on `interactive/danger` | 4.8 | **3.8** |
| `status/violet/on-solid` on `status/violet/solid` | 5.7 | **4.2** |
| `status/indigo/on-solid` on `status/indigo/solid` | 6.3 | **4.5** (4.47) |
| `interactive/on-primary` on `interactive/primary` | 5.2 (blue) | **3.7** (blue only) |
| `button/primary-fg` on `button/primary-bg` | 5.2 (blue) | **3.7** (blue only) |
| `interactive/danger-text` on `status/critical/subtle` (danger Menu item on hover) | **4.4** | 5.8 |

Most failures are the **solid** badge look in dark mode: the solid fill gets lighter but `on-solid` stays white. A dark `on-solid` (e.g. neutral/950) in dark mode fixes most of them.

A slightly darker `interactive/danger-text`, or a lighter `status/critical/subtle`, in light mode fixes the danger Menu item row.

## Fixed in Figma (1.0.2)

- `text/tertiary` now points to neutral/600 in light mode and neutral/400 in dark mode (it was neutral/500 in both). Its 13 failing pairs (meta lines, table headers, Kanban counts, menu shortcuts, Tab counts) now pass, with the lowest at 5.2:1. In both modes it now matches `text/secondary`; if the two need to look different again, move `text/secondary` one more step (neutral/700 light, neutral/300 dark), which keeps it above 8:1.
- Nav item and Icon rail item, inverse hover and selected: the `text/inverse` layer is now 10% (hover) and 15% (selected) in Figma, matching the code. It was 100%, which hid the white label.
