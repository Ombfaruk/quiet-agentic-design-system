import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot, statusDotTones, type StatusDotTone } from './StatusDot';

const meta = {
  title: 'Components/Base/Status dot',
  component: StatusDot,
  args: { tone: 'success', size: 8, label: 'Online' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a small solid circle for state. Figma: Status dot.

**Use for:** online or offline, running or stopped, next to a name or row.

**Never:** use it as the only sign of state; keep a word nearby or pass \`label\`.

**Checks:** sizes 6 and 8. Hidden from screen readers unless \`label\` is set.`,
      },
    },
  },
} satisfies Meta<typeof StatusDot>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(Object.keys(statusDotTones) as StatusDotTone[]).map((tone) => (
        <div key={tone} className="flex items-center gap-8 type-caption-12-regular text-text-secondary">
          <StatusDot tone={tone} size={6} />
          <StatusDot tone={tone} size={8} />
          {tone}
        </div>
      ))}
    </div>
  ),
};
