import { forwardRef, useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Tab, type TabLook } from '../tab/Tab';
import type { IconName } from '../../icons';
import { cx } from '../../lib/cx';

export interface TabBarItem {
  value: string;
  label: ReactNode;
  count?: ReactNode;
  icon?: IconName;
  disabled?: boolean;
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma: Tabs slot. */
  tabs: TabBarItem[];
  value: string;
  onChange: (value: string) => void;
  /** Figma: Look. */
  look?: TabLook;
  /** Accessible name for the tab list. */
  label: string;
  /** Builds the id of each tab's panel, so tabs get aria-controls. Render every panel (hide the others), with role="tabpanel" and aria-labelledby the tab id (`${idBase}-tab-${value}`). */
  idBase?: string;
}

/** Figma: Tab bar. Switches between sections of one page. Arrow keys, Home and End move the selection. */
export const TabBar = forwardRef<HTMLDivElement, TabBarProps>(function TabBar(
  { tabs, value, onChange, look = 'underline', label, idBase, className, ...rest },
  ref,
) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = tabs.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0);
  const onKey = (e: KeyboardEvent, i: number) => {
    const at = enabled.indexOf(i);
    let next = -1;
    if (e.key === 'ArrowRight') next = enabled[(at + 1) % enabled.length];
    else if (e.key === 'ArrowLeft') next = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    if (next < 0) return;
    e.preventDefault();
    onChange(tabs[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={label}
      data-look={look}
      className={cx('flex items-center', look === 'underline' ? 'gap-20 border-b border-border-default' : 'gap-4', className)}
      {...rest}
    >
      {tabs.map((t, i) => (
        <Tab
          key={t.value}
          ref={(el) => { refs.current[i] = el; }}
          id={idBase ? `${idBase}-tab-${t.value}` : undefined}
          aria-controls={idBase ? `${idBase}-panel-${t.value}` : undefined}
          look={look}
          label={t.label}
          count={t.count}
          icon={t.icon}
          disabled={t.disabled}
          selected={t.value === value}
          onClick={() => onChange(t.value)}
          onKeyDown={(e) => onKey(e, i)}
        />
      ))}
    </div>
  );
});
