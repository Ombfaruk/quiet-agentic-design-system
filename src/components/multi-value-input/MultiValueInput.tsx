import { forwardRef, useState, type InputHTMLAttributes, type KeyboardEvent } from 'react';
import { Icon } from '../../icons';
import { cx } from '../../lib/cx';
import { Avatar, type AvatarTone } from '../avatar/Avatar';

export interface MultiValueToken {
  value: string;
  label: string;
  /** Figma Kind=people: an avatar shows before the label. */
  initials?: string;
  tone?: AvatarTone;
}

export interface MultiValueInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  /** Figma: Tokens slot. */
  values: MultiValueToken[];
  onChange: (values: MultiValueToken[]) => void;
  /** Figma: Kind. People tokens show an avatar. */
  kind?: 'people' | 'tags';
  /** Turns typed text into a token. Default: a tag with the text as value and label. */
  toToken?: (text: string) => MultiValueToken | null;
  /** Class for the outer box. */
  fieldClassName?: string;
}

/** Figma: Multi-value input. Tokens and a text field. Enter or comma adds, Backspace on empty removes the last. */
export const MultiValueInput = forwardRef<HTMLInputElement, MultiValueInputProps>(function MultiValueInput(
  { values, onChange, kind = 'tags', toToken = (t) => ({ value: t, label: t }), fieldClassName, className, onKeyDown, ...rest },
  ref,
) {
  const [text, setText] = useState('');
  const add = () => {
    const t = text.trim();
    if (!t) return;
    const token = toToken(t);
    if (token && !values.some((v) => v.value === token.value)) onChange([...values, token]);
    setText('');
  };
  const key = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
    else if (e.key === 'Backspace' && !text && values.length) onChange(values.slice(0, -1));
  };
  return (
    <div
      className={cx(
        'flex min-h-36 w-full flex-wrap items-center gap-4 px-6 py-6 rounded-input-radius bg-input-bg border border-input-border text-text-primary',
        'hover:border-border-strong focus-within:border-input-border-focus focus-within:shadow-focus-default',
        fieldClassName,
      )}
    >
      {values.map((v) => (
        <span key={v.value} className="inline-flex h-multi-value-token-height items-center gap-4 rounded-6 border border-border-subtle bg-surface-muted pl-4 pr-2 type-caption-12-medium">
          {kind === 'people' && <Avatar initials={v.initials ?? v.label.slice(0, 2)} tone={v.tone} size={20} className="-ml-2 size-18" aria-hidden="true" />}
          <span className={kind === 'tags' ? 'pl-2' : undefined}>{v.label}</span>
          <button type="button" aria-label={`Remove ${v.label}`} onClick={() => onChange(values.filter((x) => x.value !== v.value))} className="inline-flex size-16 items-center justify-center rounded-4 text-icon-tertiary hover:bg-interactive-ghost-hover outline-none focus-visible:shadow-focus-default cursor-pointer">
            <Icon name="close" size={12} />
          </button>
        </span>
      ))}
      <input
        ref={ref}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={key}
        onBlur={add}
        className={cx('h-multi-value-token-height min-w-80 flex-1 bg-transparent px-4 type-body-13-regular outline-none placeholder:text-text-tertiary', className)}
        {...rest}
      />
    </div>
  );
});
