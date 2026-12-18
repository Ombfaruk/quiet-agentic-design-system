import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressSegmented } from './ProgressSegmented';

const meta = {
  title: 'Components/Display/Progress segmented',
  component: ProgressSegmented,
  args: { steps: 4, done: 2, tone: 'brand', label: 'Setup progress' },
  parameters: { docs: { description: { component: `**What it is:** a row of equal segments, filled as steps finish. Figma: Progress segmented.

**Use for:** short step counts, such as onboarding or a checklist of 4 to 6 items.

**Never:** use more than about 8 segments (use Progress bar); show step names (use Stepper).

**Checks:** announces "2 of 4". Always pass \`label\`.` } } },
} satisfies Meta<typeof ProgressSegmented>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <ProgressSegmented steps={4} done={1} label="Brand, 4 steps" />
      <ProgressSegmented steps={6} done={4} label="Brand, 6 steps" />
      <ProgressSegmented steps={4} done={4} tone="success" label="Success, 4 steps" />
      <ProgressSegmented steps={6} done={3} tone="success" label="Success, 6 steps" />
    </div>
  ),
};

