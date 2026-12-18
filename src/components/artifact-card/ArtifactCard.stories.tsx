import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArtifactCard } from './ArtifactCard';
import { Button } from '../button/Button';
import { IconButton } from '../icon-button/IconButton';

const actions = (
  <>
    <Button variant="secondary" size="xs">Open</Button>
    <IconButton icon="more" label="More actions" variant="ghost" size="xs" />
  </>
);

const meta = {
  title: 'Components/AI/Artifact card',
  component: ArtifactCard,
  args: { title: 'At-risk renewals brief', meta: 'Doc · 2 pages · edited just now', kind: 'doc', layout: 'card', actions },
  parameters: {
    docs: { description: { component: `**What it is:** something the agent made, such as a doc, table or email, shown as a card the person can open. Figma: Artifact card.

**Use for:** card at the end of an answer that produced a file; inline inside a message or list of outputs.

**Never:** paste the whole document into the chat instead; show more than two actions; use it for files the person uploaded (use File row).

**Checks:** an article named by its title. The preview sketch is hidden from screen readers. Kind sets the tile: doc (blue), table (green), email (violet).` } },
  },
} satisfies Meta<typeof ArtifactCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <div className="flex flex-wrap gap-12">
        <ArtifactCard kind="doc" title="At-risk renewals brief" meta="Doc · 2 pages" actions={actions} />
        <ArtifactCard kind="table" title="Renewals by owner" meta="Table · 12 rows" actions={actions} />
        <ArtifactCard kind="email" title="Check-in to Brightline" meta="Email draft" actions={actions} />
      </div>
      <div className="flex max-w-message-bubble-max-width flex-col gap-8">
        <ArtifactCard layout="inline" kind="doc" title="At-risk renewals brief" meta="Doc · 2 pages" actions={actions} />
        <ArtifactCard layout="inline" kind="email" title="Check-in to Brightline" meta="Email draft" actions={actions} />
      </div>
    </div>
  ),
};
