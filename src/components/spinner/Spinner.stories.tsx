import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner, type SpinnerSize } from './Spinner';

const sizes: SpinnerSize[] = [12, 16, 20, 24];

const meta = {
  title: 'Components/Base/Spinner',
  component: Spinner,
  args: { size: 16, tone: 'default' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a track with a turning arc. Figma: Spinner.

**Use for:** short waits where you can't show progress, like a button that is saving.

**Never:** show it for more than a few seconds without saying what is happening; use Skeleton for loading layouts.

**Checks:** has \`role="status"\` and a label ("Loading" by default). Stops turning with reduced motion. The 800ms turn is not a Figma variable yet.`,
      },
    },
  },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <div className="flex items-center gap-16">{sizes.map((s) => <Spinner key={s} size={s} />)}</div>
      <div className="flex items-center gap-16">{sizes.map((s) => <Spinner key={s} size={s} tone="brand" />)}</div>
      <div className="flex items-center gap-16 rounded-8 bg-surface-inverse p-12">{sizes.map((s) => <Spinner key={s} size={s} tone="inverse" />)}</div>
    </div>
  ),
};
