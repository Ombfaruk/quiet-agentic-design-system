import type { Meta, StoryObj } from '@storybook/react-vite';
import { Keycap } from './Keycap';

const meta = {
  title: 'Components/Base/Keycap',
  component: Keycap,
  args: { children: '⌘', size: 'sm', tone: 'default' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** one keyboard key, rendered as \`<kbd>\`. Figma: Keycap.

**Use for:** shortcuts in menus, tooltips and search fields.

**Never:** put words or a whole shortcut in one cap; use one cap per key.

**Checks:** use the inverse tone on dark surfaces such as tooltips.`,
      },
    },
  },
} satisfies Meta<typeof Keycap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <div className="flex items-center gap-4"><Keycap>⌘</Keycap><Keycap>K</Keycap><Keycap size="md">⌘</Keycap><Keycap size="md">K</Keycap></div>
      <div className="flex items-center gap-4 rounded-8 bg-surface-inverse p-8">
        <Keycap tone="inverse">⌘</Keycap><Keycap tone="inverse">K</Keycap><Keycap tone="inverse" size="md">⌘</Keycap><Keycap tone="inverse" size="md">K</Keycap>
      </div>
    </div>
  ),
};
