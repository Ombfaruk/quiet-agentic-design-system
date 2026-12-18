import type { Meta, StoryObj } from '@storybook/react-vite';
import { PriorityIcon, priorityLevels } from './PriorityIcon';

const meta = {
  title: 'Components/Display/Priority icon',
  component: PriorityIcon,
  args: { level: 'high' },
  parameters: { docs: { description: { component: `**What it is:** a 16 by 16 priority mark. Figma: Priority icon.

**Use for:** the priority of an issue or task, in rows, cards and pickers.

**Never:** recolor the bars per level; use urgent for anything that can wait.

**Checks:** named "{Level} priority" by default. Pass \`label=""\` when the level is already written next to it.` } } },
} satisfies Meta<typeof PriorityIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllLevels: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {priorityLevels.map((l) => (
        <div key={l} className="flex items-center gap-8 type-body-13-regular text-text-secondary">
          <PriorityIcon level={l} label="" /> {l}
        </div>
      ))}
    </div>
  ),
};

