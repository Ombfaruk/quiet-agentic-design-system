import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from '../button/Button';

const meta = {
  title: 'Components/Display/Empty state',
  component: EmptyState,
  args: { size: 'inline', kind: 'first-use', title: 'No invoices yet', description: 'Create your first invoice to start getting paid.' },
  parameters: { docs: { description: { component: `**What it is:** a short message where content would be. Figma: Empty state.

**Use for:** first use (invite the first action), no results (help widen the search) and load errors (offer a retry).

**Never:** leave a blank area; blame the person; offer more than two actions.

**Checks:** the error kind has role alert. Use one primary Button for first use and secondary Buttons for the others.` } } },
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllKinds: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-16">
      <EmptyState kind="first-use" title="No invoices yet" description="Create your first invoice to start getting paid." actions={<Button size="sm">New invoice</Button>} />
      <EmptyState kind="no-results" title="No matches" description="Try a shorter search or clear the filters." actions={<Button size="sm" variant="secondary">Clear filters</Button>} />
      <EmptyState kind="error" title="Couldn't load invoices" description="Check your connection and try again." actions={<Button size="sm" variant="secondary">Try again</Button>} />
    </div>
  ),
};

export const Page: Story = {
  args: { size: 'page', actions: <Button>New invoice</Button> },
};

