import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

const meta = {
  title: 'Components/Base/Divider',
  component: Divider,
  args: { orientation: 'horizontal', look: 'default' },
  decorators: [(Story) => <div className="w-overlay-width-sm"><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a hairline rule between groups, optionally with a centered label. Figma: Divider.

**Use for:** separating sections of a menu, card or form; "or" between two sign-in options.

**Never:** use it to add space; use gap or padding instead.

**Checks:** labelled dividers are horizontal only. In Figma the labelled default uses border/subtle lines; code uses the chosen style for both (see docs/newpart.md).`,
      },
    },
  },
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithLabel: Story = { args: { label: 'or' } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <Divider />
      <Divider look="subtle" />
      <Divider label="or" />
      <Divider label="or" look="subtle" />
      <div className="flex h-24 gap-16">
        <Divider orientation="vertical" />
        <Divider orientation="vertical" look="subtle" />
      </div>
    </div>
  ),
};
