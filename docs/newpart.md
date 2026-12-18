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
