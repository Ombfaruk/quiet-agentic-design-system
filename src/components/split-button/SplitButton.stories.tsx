import type { Meta, StoryObj } from '@storybook/react-vite';
import { SplitButton } from './SplitButton';

const meta = {
  title: 'Components/Actions/Split button',
  component: SplitButton,
  args: { children: 'Save changes', variant: 'primary', size: 'md' },
  parameters: { docs: { description: { component: `**What it is:** a main action joined to a chevron that opens related actions. Figma: Split button.

**Use for:** a common default with a few alternatives (Save / Save as draft).

**Never:** hide the main action in the menu; use it when the alternatives are unrelated.

**Checks:** the chevron has its own label ("More options") and \`aria-haspopup\`. Wire \`onMenuClick\` to a Menu.` } } },
} satisfies Meta<typeof SplitButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-12">
      <SplitButton>Save changes</SplitButton>
      <SplitButton size="sm">Save</SplitButton>
      <SplitButton variant="secondary">Export</SplitButton>
      <SplitButton variant="secondary" size="sm">Export</SplitButton>
      <SplitButton disabled>Disabled</SplitButton>
    </div>
  ),
};
