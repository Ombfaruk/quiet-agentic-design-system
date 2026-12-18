import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from './Breadcrumb';

const meta = {
  title: 'Components/Navigation/Breadcrumb',
  component: Breadcrumb,
  args: {
    items: [
      { label: 'Leads', href: '#', icon: 'users' },
      { label: 'Jane Doe' },
    ],
    menuLabel: undefined,
  },
  parameters: {
    docs: { description: { component: `**What it is:** the path from a list to the record you're on, with links back up. Figma: Breadcrumb.

**Use for:** record pages two or three levels deep. Add the menu (menuLabel) to jump to sibling records without going back.

**Never:** go deeper than three levels; repeat the page title as a fourth crumb; use it as the only way back on mobile.

**Checks:** a nav named "Breadcrumb" with an ordered list. Parents are links; the last item has aria-current="page" and is not a link. Separators are hidden from screen readers.` } },
  },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <Breadcrumb label="Depth 2" items={[{ label: 'Leads', href: '#', icon: 'users' }, { label: 'Jane Doe' }]} />
      <Breadcrumb label="Depth 2 with menu" items={[{ label: 'Leads', href: '#', icon: 'users' }, { label: 'Jane Doe' }]} menuLabel="Other leads" />
      <Breadcrumb label="Depth 3" items={[{ label: 'Settings', href: '#', icon: 'settings' }, { label: 'Members', href: '#' }, { label: 'Jane Doe' }]} menuLabel="Other members" />
    </div>
  ),
};
