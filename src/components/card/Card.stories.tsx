import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Button } from '../button/Button';
import { IconButton } from '../icon-button/IconButton';

const meta = {
  title: 'Components/Containers/Card',
  component: Card,
  args: {
    title: 'Monthly usage',
    description: 'Seats and storage across all workspaces',
    look: 'outline',
    children: <p className="type-body-13-regular text-text-secondary">Card body goes here.</p>,
  },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a container for one topic. Figma: Card (outline, elevated, tinted).

**Use for:** grouping a title, content and actions. Tinted for dashboard tiles with an inner header card.

**Never:** nest cards inside cards (tinted's inner header is the one exception); put more than two actions in the footer.

**Checks:** slots map to props: \`title\`, \`description\`, \`headerActions\`, \`footer\`, \`footerMeta\`; body is \`children\`. Tinted has no footer.`,
      },
    },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div className="grid grid-cols-3 gap-24 items-start">
      {(['outline', 'elevated', 'tinted'] as const).map((look) => (
        <Card
          key={look}
          {...args}
          look={look}
          headerActions={<IconButton icon="more" label="More actions" size="sm" />}
          footer={<Button size="sm" variant="secondary">View details</Button>}
          footerMeta="Updated 2h ago"
        />
      ))}
    </div>
  ),
};
