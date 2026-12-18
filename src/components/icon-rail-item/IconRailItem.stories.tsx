import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconRailItem } from './IconRailItem';

const meta = {
  title: 'Components/Navigation/Icon rail item',
  component: IconRailItem,
  args: { icon: 'inbox', label: 'Inbox', href: '#', selected: false, badge: false, inverse: false, tooltip: true },
  decorators: [(S) => <nav aria-label="Apps" className="pt-40"><S /></nav>],
  parameters: {
    docs: { description: { component: `**What it is:** one icon-only link in a narrow rail on the far left of an app. Figma: Icon rail item.

**Use for:** switching between the main areas of a product (Home, Inbox, Projects) when the sidebar beside it shows the pages of that area.

**Never:** use icons people won't recognise without a label; put more than about seven items in the rail; use it for actions.

**Checks:** label is required and names the link. It also shows as a tooltip on hover and focus. When badge is on, say why in the label ("Inbox, 3 unread"), because the dot alone is not read out.` } },
  },
} satisfies Meta<typeof IconRailItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Rail: Story = {
  render: () => (
    <div className="flex gap-24">
      <div className="flex flex-col gap-4 rounded-12 bg-surface-canvas p-8">
        <IconRailItem href="#" icon="home" label="Home" tooltip={false} />
        <IconRailItem href="#" icon="inbox" label="Inbox, 3 unread" badge selected tooltip={false} />
        <IconRailItem href="#" icon="kanban" label="Projects" tooltip={false} />
        <IconRailItem href="#" icon="chart" label="Reports" tooltip={false} />
      </div>
      <div className="flex flex-col gap-4 rounded-12 bg-surface-inverse p-8">
        <IconRailItem inverse href="#" icon="home" label="Home" tooltip={false} />
        <IconRailItem inverse href="#" icon="inbox" label="Inbox, 3 unread" badge selected tooltip={false} />
        <IconRailItem inverse href="#" icon="kanban" label="Projects" tooltip={false} />
      </div>
    </div>
  ),
};
