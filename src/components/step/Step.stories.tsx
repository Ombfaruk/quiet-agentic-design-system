import type { Meta, StoryObj } from '@storybook/react-vite';
import { Step, stepStates } from './Step';

const meta = {
  title: 'Components/Display/Step',
  component: Step,
  args: { state: 'current', label: 'Billing details', index: 2 },
  parameters: { docs: { description: { component: `**What it is:** one step of a process. Figma: Step.

**Use for:** building your own step lists. Most screens should use Stepper, which lays steps out for you.

**Never:** show more than one current step; use error without saying what to fix.

**Checks:** the current step has aria-current="step". The node is decorative; the label and meta carry the meaning. Figma's 1.5 border on current is 2 in code.` } } },
} satisfies Meta<typeof Step>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      {stepStates.map((s, i) => <Step key={s} state={s} index={i + 1} label={['Account', 'Billing details', 'Invite team', 'Connect bank'][i]} />)}
    </div>
  ),
};

