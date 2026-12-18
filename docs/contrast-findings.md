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
| `text/tertiary` on `surface/sheet` | 4.7 | **3.7** |
| `text/tertiary` on `surface/canvas` | **4.3** | **4.0** |
| `text/tertiary` on `tile/bg` (Stat tile tinted meta) | **4.0** | **3.4** |
| `text/tertiary` on `card/bg` | 4.7 | **3.7** |
| `text/tertiary` on `surface/hover` (Property row label on hover) | **4.0** | **3.0** |
| `interactive/on-primary` on `interactive/primary` | 5.2 (blue) | **3.7** (blue only) |
| `button/primary-fg` on `button/primary-bg` | 5.2 (blue) | **3.7** (blue only) |
| `text/tertiary` on `overlay/bg` (menu shortcuts, group labels) | 4.7 | **3.4** |
| `text/tertiary` on `card/footer-bg` (Command palette footer hints) | **4.5** (4.48) | **4.0** |
| `interactive/danger-text` on `status/critical/subtle` (danger Menu item on hover) | **4.4** | 5.8 |
| `text/tertiary` on `surface/selected` (count in a selected pill Tab) | **3.7** | **3.0** |
| `text/tertiary` on `table/header-bg` (Table header cell labels) | **4.5** (4.48) | **4.0** |
| `text/tertiary` on `surface/muted` (Kanban column count, tinted Group header) | **4.0** | **3.4** |
| `text/tertiary` on `status/info/subtle` (Kanban column count) | **4.3** | **3.1** |
| `text/tertiary` on `status/warning/subtle` (Kanban column count) | **4.4** | **3.3** |
| `text/tertiary` on `status/success/subtle` (Kanban column count) | **4.5** (4.46) | **3.1** |

Most failures are the **solid** badge look in dark mode: the solid fill gets lighter but `on-solid` stays white. A dark `on-solid` (e.g. neutral/950) in dark mode fixes most of them.

`text/tertiary` (neutral/500) passes only on `surface/sheet` in light mode. Display components use it for meta lines, times, legend values and step labels, so on the canvas, a tinted tile or a hovered row it falls just under 4.5:1. Moving `text/tertiary` one step darker (neutral/600) in Figma fixes all of these rows. Storybook's Accessibility tab shows these as color-contrast results until then.


Containers (0.4.0) add three rows: `text/tertiary` again (menus and the command palette footer), and red danger text on its own hover fill in light mode (4.4). A slightly darker `interactive/danger-text`, or a lighter `status/critical/subtle`, in light mode fixes the last one.

Navigation (0.5.0) adds one row: the tertiary count inside a selected pill Tab. The same `text/tertiary` fix covers it. Figma's inverse hover and selected fills for Nav item and Icon rail item are a solid `text/inverse` layer at 100%, which would hide the white label; code uses `text/inverse` at 10% (hover) and 15% (selected) over `surface/inverse` instead.

Data (0.6.0) adds five rows, all `text/tertiary`: table header labels and the counts on tinted Kanban columns. The same one-step-darker `text/tertiary` fix covers them.

Workflow (1.0.0) adds no new failing pairs. The open items for Figma are the `text/tertiary` step (all `text/tertiary` rows above), the dark-mode solid badges and `interactive/danger-text` on its hover fill.
