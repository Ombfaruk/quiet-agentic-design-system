import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';

export interface UserMessageProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Text. Line breaks are kept. */
  children: ReactNode;
  /** Figma: Attachments slot. File rows (chip layout) above the bubble. */
  attachments?: ReactNode;
  /** Read out before the message, hidden on screen. */
  authorLabel?: string;
}

/** Figma: User message. What the person asked, right aligned in a bubble. */
export const UserMessage = forwardRef<HTMLDivElement, UserMessageProps>(function UserMessage(
  { children, attachments, authorLabel = 'You', className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('flex flex-col items-end gap-6', className)} {...rest}>
      {attachments && <div className="flex flex-wrap justify-end gap-6">{attachments}</div>}
      <div className="max-w-message-bubble-max-width whitespace-pre-wrap rounded-16 rounded-br-6 bg-surface-muted px-14 py-10 type-body-14-regular text-text-primary">
        <span className="sr-only">{authorLabel}: </span>
        {children}
      </div>
    </div>
  );
});
