import type { Meta, StoryObj } from '@storybook/react-vite';
import { CountChip, countChipSizes, countChipTones, type CountChipSize, type CountChipTone } from './CountChip';

const meta = {
  title: 'Components/Display/Count chip',
  component: CountChip,
  args: { count: 8, tone: 'neutral', size: 'md' },
  parameters: { docs: { description: { component: `**What it is:** a small rounded number. Figma: Count chip.

**Use for:** counts next to a label, such as unread messages on a nav item or a tab.

**Never:** put words in it (use Badge); use critical for counts that aren't urgent.

**Checks:** when the number alone doesn't say what it counts, put the meaning in the parent's accessible name, e.g. "Inbox, 8 unread".` } } },
} satisfies Meta<typeof CountChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(Object.keys(countChipSizes) as CountChipSize[]).map((s) => (
        <div key={s} className="flex items-center gap-8">
          {(Object.keys(countChipTones) as CountChipTone[]).map((t) => <CountChip key={t} tone={t} size={s} count={8} />)}
          <CountChip tone="brand" size={s} count={128} />
        </div>
      ))}
    </div>
  ),
};

