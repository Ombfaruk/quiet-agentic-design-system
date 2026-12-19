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
| Label a category a person adds or removes | `Tag` (`onRemove` to remove) | Badge, which is for status |
| Show a count next to a label | `CountChip` | A Badge with a number |
| Show an issue's priority | `PriorityIcon` | Coloured text |
| Show a known amount done | `ProgressBar`; few equal steps `ProgressSegmented`; compact `ProgressRing` | Spinner |
| Show a multi-step process | `Stepper` (nodes, bar or chevron); custom lists `Step` | Tabs |
| Show a headline number | `Metric`; in its own tile `StatTile` | Plain large text |
| Show a record's fields in a side panel | `PropertyRow` | A two-column table |
| Show history or activity | `TimelineItem` inside an `ol` | A plain list of dates |
| Explain an empty area | `EmptyState` (first use, no results, error) | A blank space |
| Name the series of a chart | `LegendItem` | Coloured text |
| Group a topic | `Card` | Nested cards |
| Ask for focused input or confirmation | `Dialog` | A new page |
| Show one record without leaving a list | `Drawer` | A Dialog with a long form; a drawer inside a drawer |
| Link to a page from the sidebar | `NavItem` (level 1 for a child page) | Button; a third level of nesting |
| Name a group of sidebar links | `NavGroupLabel` | A page heading; a label over one item |
| Switch workspace or team | `WorkspaceSwitcher` as a `Menu` trigger | The account menu; a Select |
| Switch between the main areas of an app | `IconRailItem` in a narrow rail | Icons nobody knows without a label |
| Switch sections of one page | `TabBar` (underline; pill inside a panel) | NavItem; Segmented control for a setting |
| Show where a record sits and go back up | `Breadcrumb` (two or three levels) | A fourth crumb repeating the title |
| Move through pages of rows or slides | `Pagination` (range for tables, dots for slides) | Numbered page links for data tables |
| Start a page with title, facts and actions | `PageHeader` (record, or tool for a 48 bar) | Two page headers; filters in the header |
| Show records people compare, sort and select | `Table` + `TableHeaderCell` + `TableRow` + `TableCell` | A list of cards; a table for layout |
| Show a simple list of mail, people or results | `ListRow` (md with meta, sm dense) | A Table when nobody compares columns |
| Open and close a group of rows | `GroupHeader` (plain in lists, tinted between groups) | Nested groups; a page heading |
| Show work moving through stages | `KanbanColumn` with `KanbanCard`s | More than six columns; buttons inside cards |
| Show an attached or uploading file | `FileRow` (row in lists, chip in a composer) | A thumbnail and a type tile together |
| Show what the person asked the agent | `UserMessage` | An avatar on every message; actions in the bubble |
| Show the agent's answer | `AIMessage` with `SourceChip`s and `MessageActions` | Actions while streaming; a raw error |
| Let people copy, rate or regenerate an answer | `MessageActions` | More than four actions in the row |
| Cite where a fact came from | `SourceChip` (numbered, matches the text) | Full URLs; sources the answer didn't use |
| Show the steps an agent is taking | `Plan` with `ReasoningStep`s | A Plan for a one-step answer; inner monologue as steps |
| Offer the next question or task | `SuggestionRow` (two or three) | More than three; things the agent can't do |
| Give starter prompts on an empty chat | `PromptChip` (three or four, real work) | Generic prompts; chips after the chat starts |
| Show something the agent made | `ArtifactCard` (card at the end, inline in a list) | Pasting the whole doc into the chat; File row |
| Let people write to the agent | `Composer` (Stop while running, blocked with a reason) | A disabled box with no reason |
| Show how full the context window is, with tokens and cost | `ContextMeter` (trigger in the composer toolbar, card in a usage panel) | A bar people must watch every turn; full with no way out |
| Show what tools the agent ran | `ToolCallGroup` with `ToolCall`s (collapsed once the answer is done) | Every call open by default; secrets in the input |
| Ask before a call that sends, pays, deletes or reaches people | `ToolCall` with `state="approval"` | Approval on read-only calls; a Dialog for a single call |
| Let the agent stop and ask the person to choose | `AgentQuestion` (2 to 8 options, answered folds to one line) | Questions the agent could look up; a pre-picked option that sends or pays |
| Show code, commands or config | `CodeBlock` (collapses past 12 lines) | Prose in a code block; hand-picked colours |
| Let people add files by dropping or browsing | `DropZone`, then `FileRow` for each file | Hidden limits; "Upload failed" with no file name |
| Say what starts a workflow | `TriggerPill` at the top of the flow | A code name for the event; two triggers in one pill |
| Join rules or steps with IF, AND, OR, THEN | `Combinator` | Symbols; lower case; AND and OR mixed in one block |
| Write one rule as a sentence | `ConditionRow` (field, operator, value) | Symbols like > or ==; an error shown only by colour |
| Group rules that must all or any be true | `ConditionBlock` (AND or OR) | Mixed AND/OR rows; more than two levels of nesting |
| Show one step of an automation | `NodeCard` (trigger, action, AI step, condition, delay) | Raw JSON in the summary; settings inside the card |
| Join steps and add or branch between them | `Connector` (plain, add, branch) | Free lines with no keyboard way to add a step |
| Quick settings next to a button (filters, snooze) | `Popover` | A Dialog; a popover inside a popover |
| Row or page actions behind a More button | `Menu` + `MenuItem` (danger last, after `MenuDivider`) | A row of many buttons |
| Jump to any record or run a command from the keyboard | `CommandPalette` inside `Dialog` | The only way to reach a feature |
| Tell the person about a state of this page | `Callout` | A Toast; more than one per area |
| Something that affects the whole session (billing, viewing as) | `SystemBar` | A Callout repeated on every page |
| Confirm an action that just happened, offer Undo | `Toast` | A Callout; a Toast that asks a question |
| Name an icon-only button or show its shortcut | `Tooltip` | Hiding needed information in a tooltip |
