import { forwardRef } from 'react';
import { cx } from '../../lib/cx';
import { Input, type InputProps } from '../input/Input';
import { Keycap } from '../keycap/Keycap';

export type SearchLook = 'outline' | 'soft';

export interface SearchProps extends Omit<InputProps, 'leadingIcon' | 'trailing' | 'size' | 'type'> {
  /** Figma: Look. */
  look?: SearchLook;
  /** Figma: Size. */
  size?: 'sm' | 'md';
  /** Figma: Shortcut. Keys to show, e.g. ['⌘', 'K']. */
  shortcut?: string[];
}

/** Figma: Search. A search field with an optional keyboard shortcut hint. */
export const Search = forwardRef<HTMLInputElement, SearchProps>(function Search(
  { look = 'outline', size = 'md', shortcut, placeholder = 'Search', fieldClassName, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  return (
    <Input
      ref={ref}
      type="search"
      size={size}
      leadingIcon="search"
      placeholder={placeholder}
      aria-label={ariaLabel ?? placeholder}
      trailing={shortcut?.length ? <span className="inline-flex gap-2">{shortcut.map((k) => <Keycap key={k}>{k}</Keycap>)}</span> : undefined}
      fieldClassName={cx(look === 'soft' && 'bg-surface-muted border-transparent shadow-none hover:border-transparent', '[&_input::-webkit-search-cancel-button]:appearance-none', fieldClassName)}
      {...rest}
    />
  );
});
