import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavItem } from './NavItem';
import { Badge } from '../badge/Badge';

const meta = {
  title: 'Components/Navigation/Nav item',
  component: NavItem,
  args: { label: 'Inbox', icon: 'inbox', count: 12, href: '#', selected: false, inverse: false, level: 0 },
  decorators: [(S) => <nav aria-label="Main" className="w-nav-width"><S /></nav>],
  parameters: {
    docs: { description: { component: `**What it is:** one row in a sidebar that opens a page. Figma: Nav item.

**Use for:** top-level pages (level 0, with an icon) and pages under them (level 1, indented, no icon). Counts show how many things wait there.

**Never:** use it for actions that don't change the page (use Menu item or Button); put two counts on one row; nest deeper than level 1.

**Checks:** it is a link (pass href). The current page gets aria-current="page" through selected. Only one item in a nav is selected. Put items inside a nav with an aria-label.` } },
  },
} satisfies Meta<typeof NavItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <NavItem href="#" icon="home" label="Home" />
      <NavItem href="#" icon="inbox" label="Inbox" count={12} selected />
      <NavItem href="#" icon="folder" label="Projects" trailing={<Badge size="sm" tone="info">New</Badge>} />
      <NavItem href="#" label="Website redesign" level={1} />
      <NavItem href="#" label="Q1 launch" level={1} count={4} />
    </div>
  ),
};

export const Inverse: Story = {
  render: () => (
    <div className="flex flex-col gap-2 rounded-10 bg-surface-inverse p-8">
      <NavItem inverse href="#" icon="home" label="Home" />
      <NavItem inverse href="#" icon="inbox" label="Inbox" count={12} selected />
      <NavItem inverse href="#" icon="settings" label="Settings" />
    </div>
  ),
};
