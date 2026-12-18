# Decision map: pick a component by job

| You need to… | Use | Not |
|---|---|---|
| Trigger the main action of a view | `Button variant="primary"` (one per view) | Two primaries side by side |
| Offer a default action plus alternatives | `SplitButton` | A primary Button next to a Select |
| Run an action from an icon only | `IconButton` with `label` | An icon without a label |
| Delete or do something destructive | `Button variant="danger"` + `Dialog kind="confirm"` | A primary Button |
| Switch between 2–4 views of the same content | `SegmentedControl` | Tabs, which change the page |
| Add or show a filter | `FilterChip` | A Select in the toolbar |
| Enter one line of text | `Field` + `Input` | Placeholder as the label |
| Search or filter a list | `Search` | `Input` with a hand-placed icon |
| Pick one of 5+ fixed options | `Field` + `Select` | Radio list |
| Pick one of 2–5 visible options | `Radio` in a fieldset, or `ChoiceCard` for big choices | Select |
| Pick many items, or a setting saved with a form | `Checkbox` (in a `ChoiceRow`) | Switch |
| Turn a setting on or off at once | `Switch` (in a `ChoiceRow`, control on the right) | Checkbox |
| Enter several values (tags, people) | `MultiValueInput` | Comma-separated Input |
| Pick a rough number on a range | `Slider` | Slider for exact numbers |
| Write a note or description | `Field` + `Textarea` | Input |
| Show a status word | `Badge` | Coloured text |
| Show a status as a dot | `StatusDot` | An icon |
| Show a person | `Avatar`; many people `AvatarGroup` | Initials in a Badge |
| Show a keyboard shortcut | `Keycap` | Plain text |
| Show loading | `Spinner` for actions, `Skeleton` for content | Both at once |
| Group a topic | `Card` | Nested cards |
| Ask for focused input or confirmation | `Dialog` | A new page |
