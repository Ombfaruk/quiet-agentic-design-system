import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { IconTile, type IconTileTone } from '../icon-tile/IconTile';
import type { IconName } from '../../icons';
import { Button } from '../button/Button';
import { cx } from '../../lib/cx';

export type ArtifactKind = 'doc' | 'table' | 'email';
export type ArtifactLayout = 'card' | 'inline';

export interface ArtifactCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Title. */
  title: ReactNode;
  /** Figma: Meta. Kind, size and when it changed, e.g. "Doc · 2 pages · edited just now". */
  meta?: ReactNode;
  /** Figma: Kind. Picks the tile icon and colour. */
  kind?: ArtifactKind;
  /** Figma: Layout. card shows a preview; inline is one row inside a message. */
  layout?: ArtifactLayout;
  /** Figma: Preview slot (card only). Defaults to a page sketch. */
  preview?: ReactNode;
  /** Figma: Actions slot. Defaults to an Open button when onOpen is set. */
  actions?: ReactNode;
  onOpen?: () => void;
}

const kinds: Record<ArtifactKind, { icon: IconName; tone: IconTileTone }> = {
  doc: { icon: 'file', tone: 'info' },
  table: { icon: 'table', tone: 'success' },
  email: { icon: 'mail', tone: 'violet' },
};

function Sketch() {
  return (
    <div aria-hidden="true" className="bg-surface-muted px-16 pt-16">
      <div className="flex flex-col gap-6 rounded-t-8 bg-surface-sheet p-12">
        <span className="h-6 w-2/5 rounded-full bg-border-strong" />
        <span className="h-6 w-full rounded-full bg-border-subtle" />
        <span className="h-6 w-5/6 rounded-full bg-border-subtle" />
        <span className="h-6 w-full rounded-full bg-border-subtle" />
        <span className="h-6 w-3/5 rounded-full bg-border-subtle" />
      </div>
    </div>
  );
}

/** Figma: Artifact card. Something the agent made (a doc, table or email) that the person can open. */
export const ArtifactCard = forwardRef<HTMLElement, ArtifactCardProps>(function ArtifactCard(
  { title, meta, kind = 'doc', layout = 'card', preview, actions, onOpen, className, ...rest },
  ref,
) {
  const id = useId();
  const k = kinds[kind];
  const card = layout === 'card';
  return (
    <article
      ref={ref}
      aria-labelledby={id}
      data-kind={kind}
      data-layout={layout}
      className={cx('overflow-hidden rounded-12 border border-card-border bg-card-bg', card ? 'w-artifact-card-width' : 'w-full', className)}
      {...rest}
    >
      {card && (preview ?? <Sketch />)}
      <div className={cx('flex items-center gap-10 p-12', card && 'border-t border-card-border')}>
        <IconTile icon={k.icon} tone={k.tone} size={32} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h3 id={id} className="truncate type-body-13-semibold text-text-primary">{title}</h3>
          {meta && <p className="truncate type-caption-12-regular text-text-tertiary">{meta}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-4">
          {actions ?? (onOpen && <Button variant="secondary" size="xs" onClick={onOpen}>Open</Button>)}
        </div>
      </div>
    </article>
  );
});
