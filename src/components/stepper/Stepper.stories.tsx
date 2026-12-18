import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stepper } from './Stepper';

const meta = {
  title: 'Components/Display/Stepper',
  component: Stepper,
  args: { 'aria-label': 'Setup', layout: 'nodes', current: 1, steps: [{ label: 'Account' }, { label: 'Billing' }, { label: 'Invite team' }, { label: 'Connect bank' }] },
  parameters: { docs: { description: { component: `**What it is:** a whole process laid out step by step. Figma: Stepper.

**Use for:** nodes for setup flows with room to spare, bar for wizard headers, chevron for a compact trail in a page header.

**Never:** use it for navigation between unrelated pages (use Tabs or Breadcrumb); hide where the person is.

**Checks:** an ordered list; the current step has aria-current="step". Pass \`aria-label\` to name the process. Set a step's \`state\` to 'error' to flag it.` } } },
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Layouts: Story = {
  render: (args) => (
    <div className="flex flex-col gap-32">
      <Stepper {...args} layout="nodes" />
      <Stepper {...args} layout="bar" />
      <Stepper {...args} layout="chevron" />
    </div>
  ),
};

export const WithError: Story = {
  args: { current: 2, steps: [{ label: 'Account' }, { label: 'Billing' }, { label: 'Invite team' }, { label: 'Connect bank', state: 'error' }] },
};

