import { Fragment, useId, useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../../icons';
import { Keycap } from '../keycap/Keycap';
import { cx } from '../../lib/cx';

export interface CommandItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Shown on the right, for example ⌘J. */
  shortcut?: string;
  /** Extra words to match on. */
  keywords?: string[];
}

export interface CommandGroup {
  label: string;
  items: CommandItem[];
}

export interface CommandHint {
  keys: string;
  label: string;
}

export interface CommandPaletteProps {
  /** Figma: Results slot, as groups of items. */
  groups: CommandGroup[];
  /** Figma: Query. Controlled value; leave unset to let the palette keep it. */
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  /** Runs when an item is chosen with a click or Enter. */
  onSelect?: (item: CommandItem) => void;
  /** Filter items by the query (case-insensitive match on label and keywords). Turn off when the results come from a server. */
  filter?: boolean;
  placeholder?: string;
  /** Accessible name of the search box. */
  label?: string;
  /** Figma: State=empty title. Gets the query. */
  emptyTitle?: (query: string) => ReactNode;
  /** Figma: State=empty hint. */
  emptyHint?: ReactNode;
  /** Footer key hints. Pass an empty array to hide the footer. */
  hints?: CommandHint[];
  className?: string;
}

const defaultHints: CommandHint[] = [
  { keys: '↵', label: 'Open' },
  { keys: '↑↓', label: 'Move' },
];

/** Figma: Command palette. Search records and run actions from the keyboard. Put it in a Dialog to open it with a shortcut. */
export function CommandPalette({
  groups,
  query: queryProp,
  defaultQuery = '',
  onQueryChange,
  onSelect,
  filter = true,
  placeholder = 'Search or run a command',
  label = 'Search commands',
  emptyTitle = (q) => (q ? `No results for “${q}”` : 'Nothing to show'),
  emptyHint,
  hints = defaultHints,
  className,
}: CommandPaletteProps) {
  const [inner, setInner] = useState(defaultQuery);
  const query = queryProp ?? inner;
  const [active, setActive] = useState(0);
  const uid = useId();
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!filter || !q) return groups;
    return groups
      .map((g) => ({ ...g, items: g.items.filter((it) => [it.label, ...(it.keywords ?? [])].some((s) => s.toLowerCase().includes(q))) }))
      .filter((g) => g.items.length);
  }, [groups, query, filter]);
  const flat = shown.flatMap((g) => g.items);
  const current = Math.min(active, flat.length - 1);
  const optionId = (i: number) => `${uid}-opt-${i}`;
  const setQuery = (q: string) => {
    if (queryProp === undefined) setInner(q);
    onQueryChange?.(q);
    setActive(0);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!flat.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((current + (e.key === 'ArrowDown' ? 1 : -1) + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const it = flat[current];
      if (it) onSelect?.(it);
    }
  };
  const starts = shown.map((_, gi) => shown.slice(0, gi).reduce((n, g) => n + g.items.length, 0));
  return (
    <div
      data-state={flat.length ? 'results' : 'empty'}
      className={cx(
        'flex w-command-palette-width max-w-full flex-col overflow-hidden rounded-overlay-radius border border-border-default bg-overlay-bg shadow-elevation-lg',
        className,
      )}
    >
      <div className="flex h-command-palette-search-height items-center gap-10 px-16 border-b border-border-subtle">
        <Icon name="search" size={18} className="shrink-0 text-icon-tertiary" />
        <input
          role="combobox"
          aria-label={label}
          aria-expanded={flat.length > 0}
          aria-controls={`${uid}-list`}
          aria-activedescendant={flat.length ? optionId(current) : undefined}
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent type-body-15-reading text-text-primary outline-none placeholder:text-text-tertiary"
        />
        <Keycap size="sm">esc</Keycap>
      </div>
      <div className="p-6">
        {flat.length ? (
          <div role="listbox" id={`${uid}-list`} aria-label={label} className="flex flex-col">
            {shown.map((g, gi) => (
              <div key={g.label} role="group" aria-labelledby={`${uid}-g${gi}`}>
                <div id={`${uid}-g${gi}`} className="px-8 pt-6 pb-4 type-label-11-medium text-text-tertiary">
                  {g.label}
                </div>
                {g.items.map((it, ii) => {
                  const i = (starts[gi] ?? 0) + ii;
                  const selected = i === current;
                  return (
                    <div
                      key={it.id}
                      id={optionId(i)}
                      role="option"
                      aria-selected={selected}
                      onMouseMove={() => setActive(i)}
                      onClick={() => onSelect?.(it)}
                      className={cx(
                        'flex h-32 cursor-pointer items-center gap-8 px-8 rounded-6 type-body-13-regular text-text-primary',
                        selected && 'bg-surface-hover',
                      )}
                    >
                      {it.icon && <Icon name={it.icon} size={16} className="shrink-0 text-icon-secondary" />}
                      <span className="min-w-0 flex-1 truncate">{it.label}</span>
                      {it.shortcut && <span className="shrink-0 type-mono-12 text-text-tertiary">{it.shortcut}</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div role="status" id={`${uid}-list`} className="flex flex-col items-center gap-4 py-28 text-center">
            <p className="type-body-13-medium text-text-primary">{emptyTitle(query)}</p>
            {emptyHint && <p className="type-caption-12-regular text-text-tertiary">{emptyHint}</p>}
          </div>
        )}
      </div>
      {hints.length > 0 && (
        <div className="flex items-center gap-16 px-16 py-8 bg-card-footer-bg border-t border-border-subtle">
          {hints.map((h) => (
            <Fragment key={h.label}>
              <span className="flex items-center gap-6">
                <Keycap size="sm">{h.keys}</Keycap>
                <span className="type-caption-12-regular text-text-tertiary">{h.label}</span>
              </span>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
