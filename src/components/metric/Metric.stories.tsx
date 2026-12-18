import type { Meta, StoryObj } from '@storybook/react-vite';
import { Metric } from './Metric';

const meta = {
  title: 'Components/Display/Metric',
  component: Metric,
  args: { label: 'Revenue', value: '$48,200', size: 'md', delta: 'up', deltaValue: '+12%', meta: 'vs last month' },
  parameters: { docs: { description: { component: `**What it is:** a labelled number. Figma: Metric.

**Use for:** key numbers on dashboards, inside Stat tile or on their own.

**Never:** use green for a rise that is bad news (pass the direction that matches good or bad); show more than one change per number.

**Checks:** the change reads "Up +12%" or "Down -0.4%" to screen readers, so color is not the only signal. Figma uses arrow-right for down; code turns arrow-up-right instead.` } } },
} satisfies Meta<typeof Metric>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-24">
      <Metric size="sm" label="Open tickets" value="128" delta="down" deltaValue="-8" meta="this week" />
      <Metric size="md" label="Revenue" value="$48,200" delta="up" deltaValue="+12%" meta="vs last month" />
      <Metric size="lg" label="Active users" value="9,412" />
    </div>
  ),
};

