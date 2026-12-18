import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Radio';

const meta = {
  title: 'Components/Inputs/Radio',
  component: Radio,
  args: { name: 'plan', 'aria-label': 'Team' },
  parameters: { docs: { description: { component: `**What it is:** one choice in a group. Figma: Radio.

**Use for:** two to five options where all should be visible.

**Never:** use a single radio alone (use Checkbox); use it for more than about five options (use Select).

**Checks:** a native radio, so arrow keys and grouping work by \`name\`. Put the group in a fieldset with a legend.` } } },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <fieldset className="flex items-center gap-12 border-0 p-0">
      <legend className="sr-only">States</legend>
      <Radio name="s" aria-label="Off" />
      <Radio name="s" aria-label="On" defaultChecked />
      <Radio name="d" aria-label="Disabled" disabled />
      <Radio name="d2" aria-label="Disabled on" disabled defaultChecked />
    </fieldset>
  ),
};
