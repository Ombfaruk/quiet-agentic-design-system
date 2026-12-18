import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton, skeletonShapes, type SkeletonShape } from './Skeleton';

const meta = {
  title: 'Components/Base/Skeleton',
  component: Skeleton,
  args: { shape: 'line', animated: true },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a grey placeholder shape shown while content loads. Figma: Skeleton.

**Use for:** loading lists, cards and profiles, in the shape of what will appear.

**Never:** use it for actions that take a moment (use Spinner); leave it on screen after an error.

**Checks:** hidden from screen readers, so set \`aria-busy\` on the loading region. Widths 96, 160, 200, 240 and the 120 block height are newPart tokens.`,
      },
    },
  },
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(Object.keys(skeletonShapes) as SkeletonShape[]).map((s) => <Skeleton key={s} shape={s} />)}
    </div>
  ),
};

export const ListRow: Story = {
  render: () => (
    <div aria-busy="true" className="flex items-center gap-12">
      <Skeleton shape="circle" />
      <div className="flex flex-col gap-8">
        <Skeleton shape="title" />
        <Skeleton shape="line short" />
      </div>
    </div>
  ),
};
