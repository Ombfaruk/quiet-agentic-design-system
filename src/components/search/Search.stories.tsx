import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search } from './Search';

const meta = {
  title: 'Components/Inputs/Search',
  component: Search,
  args: { look: 'outline', size: 'md', shortcut: ['⌘', 'K'] },
  parameters: { docs: { description: { component: `**What it is:** a search field with a search icon and an optional shortcut hint. Figma: Search.

**Use for:** filtering a list or page, or opening search with a shortcut.

**Never:** use it for typed data entry (use Input); show a shortcut you haven't wired up.

**Checks:** the placeholder doubles as the accessible name unless you pass \`aria-label\`. Soft look sits on toolbars.` } } },
} satisfies Meta<typeof Search>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex w-overlay-width-sm flex-col gap-12">
      <Search shortcut={['⌘', 'K']} />
      <Search look="soft" shortcut={['⌘', 'K']} />
      <Search size="sm" />
      <Search look="soft" size="sm" />
    </div>
  ),
};
