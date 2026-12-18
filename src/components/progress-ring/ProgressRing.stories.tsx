import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressRing } from './ProgressRing';

const meta = {
  title: 'Components/Display/Progress ring',
  component: ProgressRing,
  args: { value: 65, size: 40, label: 'Profile complete' },
  parameters: { docs: { description: { component: `**What it is:** a circular progress mark. Figma: Progress ring.

**Use for:** compact progress in rows, cards and headers. Size 40 shows the number inside.

**Never:** use it for unknown waits (use Spinner); add your own percent label next to size 40.

**Checks:** role progressbar from 0 to 100; always pass \`label\`. Stroke widths 2, 2.5 and 3.5 follow Figma.` } } },
} satisfies Meta<typeof ProgressRing>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-16">
      {([16, 24, 40] as const).map((s) => [25, 65, 100].map((v) => <ProgressRing key={`${s}-${v}`} size={s} value={v} label={`${v} percent`} />))}
    </div>
  ),
};

