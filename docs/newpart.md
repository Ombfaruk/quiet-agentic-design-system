# NewPart tokens

Values the Figma components use that are **not Figma variables yet**. They live in `tokens/tokens.json` under `newPart` (or are noted here) so no raw values sit in component code. Add them as variables in Figma, then move them out of `newPart`.

| Token / value | Used by | Value |
| --- | --- | --- |
| `badge/height-sm` | Badge size sm | 18 |
| `badge/height-md` | Badge size md | 22 |
| `overlay/width-sm` | Dialog sm (confirm) | 400 |
| `overlay/width-md` | Dialog md | 560 |
| `overlay/width-lg` | Dialog lg | 720 |
| Confirm icon tile radius 8, size 32 | Dialog confirm | unbound in Figma; uses `radius/8`, `size/32` |
| Tinted card inner header radius 12 | Card tinted | unbound in Figma; uses `card/radius` |

## Added in Sprint 2 (Base)

| Token | Value | Used by | Note |
|---|---|---|---|
| skeleton/width-line | 160 | Skeleton line | Figma shape size, not a variable |
| skeleton/width-line-short | 96 | Skeleton line short | |
| skeleton/width-title | 200 | Skeleton title | |
| skeleton/width-block | 240 | Skeleton block | |
| skeleton/height-block | 120 | Skeleton block | |
| avatar-group/overlap-20/24/32 | 5 / 6 / 8 | Avatar group | Negative gap in Figma; 5 is off the spacing scale |
| motion: spin 800ms, pulse 1600ms | | Spinner, Skeleton | Figma has no motion variables; defined in src/styles/index.css |

Open questions for Figma:
- Divider: the labelled default variant uses border/subtle lines while the plain default uses border/default. Code uses the chosen style for both.
- Logo mark size 20 and Spinner size 20 weren't fully specified; code uses Label/11 Medium and a 2px stroke.

## Added in Sprint 3 (Actions + Inputs)

| Token | Value | Used by | Note |
|---|---|---|---|
| multi-value/token-height | 22 | Multi-value input tokens | Off the spacing scale in Figma |

Notes:
- Search `soft` look: Figma doesn't bind its fill; code uses `surface/muted` with no border.
- Select, Checkbox, Radio, Switch and Slider are built on native elements (no extra packages). Select's "open" state is the platform's own list.
- Segmented control track padding is 2 in code (Figma 3 is off the scale).

## Added in Sprint 4 (Display)

| Token | Value | Used by | Note |
|---|---|---|---|
| property-row/label-width | 120 | Property row, inline layout | Fixed label column in Figma, not a variable |
| progress/width | 240 | Progress bar, Progress segmented | Figma frame width; code fills its parent up to this |

Notes:
- Tag height uses `badge/height-md` (22).
- Step current node: Figma border 1.5; code uses 2 (Tailwind has no 1.5 border).
- Priority icon and Progress ring are drawn as SVG; their bar sizes and stroke widths (2, 2.5, 3.5) are SVG geometry, not tokens.
- Metric down arrow: Figma uses arrow-right; code turns arrow-up-right by 90 degrees so up and down match.
- Bar radii that equal half the height (progress tracks, segments, step nodes) use `rounded-full`.

## Added in Sprint 5 (Containers)

| Token | Value | Used by | Note |
|---|---|---|---|
| tooltip/height | 26 | Tooltip (plain, shortcut) | Figma pads 5 top and bottom, off the scale; code centres the text in a 26 high box |
| tooltip/width-rich | 240 | Tooltip (rich) | Fixed frame width in Figma |
| toast/width | 360 | Toast | Fixed frame width in Figma |
| menu/width | 240 | Menu | Fixed frame width in Figma |
| popover/width-sm, popover/width-md | 280, 360 | Popover | Fixed frame widths in Figma |
| drawer/width-md, drawer/width-lg | 420, 560 | Drawer | Fixed frame widths in Figma |
| command-palette/width | 640 | Command palette | Fixed frame width in Figma |
| command-palette/search-height | 52 | Command palette search row | Off the spacing scale in Figma |

Notes:
- Menu, Popover and Tooltip are built without extra packages: Menu and Popover open below their trigger, close on Escape and outside clicks, and return focus. Drawer uses Radix Dialog like Dialog.
- Drawer is full height in code; Figma shows a 640 high frame. Its left corners use radius 16, the right corners are square.
- System bar action is underlined text so it reads as a link on every tone; Figma shows plain medium text.
- Menu group label and divider are exported as MenuGroupLabel and MenuDivider.

## Added in Sprint 6 (Navigation)

| Token | Value | Used by | Why it is NewPart |
|---|---|---|---|
| nav/width | 232 | Sidebar width in stories and patterns (Nav item fills its parent) | Fixed frame width in Figma |

Notes:
- Nav item, Icon rail item and Workspace switcher use `text/inverse` at 10% (hover) and 15% (selected) over `surface/inverse`. Figma stacks a solid `text/inverse` fill at 100%, which hides the label; see contrast-findings.md.
- Tab and Tab bar are separate exports. Tab bar adds the tablist role, arrow keys, Home and End, and aria-controls when you pass idBase.
- Pagination range has no page-number links on purpose; Figma shows only previous and next.

## Added in Sprint 7 (Data)

| Token | Value | Used by | Why it is NewPart |
|---|---|---|---|
| kanban/column-width | 288 | Kanban column | Fixed frame width in Figma |
| file-chip/width | 240 | File row (chip) | Fixed frame width in Figma |

Notes:
- Table is a small helper with no Figma node of its own: a labelled HTML table. Hover and selected colours sit on Table row, so cells stay transparent.
- Table cell and List row heights follow the density tokens `row/table` and `row/list`.
- File row picks the tile colour from the extension (PDF red, DOC blue, XLS green, images violet); Figma shows PDF only.
- Kanban card dragging uses a 2 degree tilt and the large elevation, as in Figma. Drag and drop itself is up to the app.

## Added in Sprint 8 (AI)

| Token | Value | Used by | Why it is NewPart |
|---|---|---|---|
| message/bubble-max-width | 480 | User message bubble | Max width in Figma |
| message/width | 640 | AI message | Fixed frame width in Figma |
| composer/max-width | 720 | Composer | Fixed frame width in Figma |
| composer/max-height | 200 | Composer text box | Not in Figma; stops the box growing past about 8 lines |
| artifact-card/width | 360 | Artifact card (card) | Fixed frame width in Figma |
| prompt-chip/width | 260 | Prompt chip | Fixed frame width in Figma |

Notes:
- Figma's Composer shows no icon on Send while running; code shows a small square Stop button so the action is clear.
- AI message hides its actions while streaming and its sources until the answer is done.
- Plan's toggle is the chevron button only, so the progress bar stays readable on its own.
- Patterns/Agent chat shows the AI components together in one turn and on an empty start page.

## Added in Sprint 9 (Workflow)

| Token | Value | Used by | Why it is NewPart |
|---|---|---|---|
| node-card/width | 320 | Node card, Connector (branch) | Fixed frame width in Figma |

Notes:
- Figma's Condition block shows "All of these are true" for both AND and OR. Code says "Any of these is true" for OR.
- Figma uses the flash icon for every Trigger pill kind. Code uses clock for schedule.
- Condition row writes its error under the row and links it with aria-describedby; Figma only turns the value red, which is colour alone.
- Node card selected uses `border/focus` with the focus shadow at the normal border width; Figma draws a 1.5 stroke, which is off the scale.
- Patterns/Workflow builder shows a tool Page header, a vertical flow of Node cards and the selected step's Condition block.

## Added in 1.2.0 (agentic components)

| Token | Value | Used by | Why it is NewPart |
|---|---|---|---|
| context-meter/width | 288 | Context meter card | Fixed frame width in Figma |
| tool-call/width | 520 | Tool call group (open), approval | Fixed frame width in Figma |
| agent-question/width | 560 | Agent question | Fixed frame width in Figma |

Notes:
- Code block and Drop zone fill their container in code; Figma shows them at 560 and 400.
- Context meter's ring is drawn in code (two circles), not with Progress ring, so it can show any value. Figma draws it with two arcs.
- Code block's colours are status text tokens: keyword violet, string success, number warning, function info, comment text/tertiary. Figma's mono font draws `=>` as one glyph; the code font may not.

