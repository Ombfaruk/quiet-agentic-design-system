import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar, progressTones, type ProgressTone } from './ProgressBar';

const meta = {
  title: 'Components/Display/Progress bar',
  component: ProgressBar,
  args: { value: 64, tone: 'brand', size: 'sm', label: 'Storage used' },
  parameters: { docs: { description: { component: `**What it is:** a thin bar that fills left to right. Figma: Progress bar.

**Use for:** a known amount done, such as an upload, a quota or a goal.

**Never:** use it for unknown waits (use Spinner); show two bars for one value.

**Checks:** role progressbar with a value from 0 to 100; always pass \`label\`. Width is \`progress/width\` (NewPart, 240) and shrinks with its parent.` } } },
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      {(Object.keys(progressTones) as ProgressTone[]).map((t) => (
        <div key={t} className="flex flex-col gap-8">
          <ProgressBar tone={t} size="sm" value={40} label={`${t} small`} />
          <ProgressBar tone={t} size="md" value={72} label={`${t} medium`} />
        </div>
      ))}
    </div>
  ),
};

