import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatTile } from './StatTile';
import { IconButton } from '../icon-button/IconButton';

const meta = {
  title: 'Components/Display/Stat tile',
  component: StatTile,
  args: { look: 'tinted', label: 'Revenue', icon: 'dollar', value: '$48,200', meta: '+12% vs last month' },
  parameters: { docs: { description: { component: `**What it is:** a metric in its own tile. Figma: Stat tile.

**Use for:** a row of headline numbers at the top of a dashboard. Bento look gives room for a small chart.

**Never:** mix looks in one row; put long text in the value; nest tiles in Cards.

**Checks:** the header icon is decorative. An action in the header must be a real button with a name, e.g. Icon button "More options".` } } },
} satisfies Meta<typeof StatTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const bars = [40, 64, 52, 80, 56, 72, 100];

export const AllLooks: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-16">
      <StatTile look="tinted" label="Revenue" icon="dollar" value="$48,200" meta="+12% vs last month" />
      <StatTile look="outline" label="Customers" icon="user" value="1,204" meta="+38 this week" />
      <StatTile look="bento" label="Signups" icon="user" value="312" meta="Last 7 days" action={<IconButton icon="more" label="More options" variant="ghost" size="xs" />}>
        <div aria-hidden="true" className="flex h-80 items-end gap-6">
          {bars.map((h, i) => (
            <span key={i} className={i === bars.length - 1 ? 'flex-1 rounded-4 bg-interactive-primary' : 'flex-1 rounded-4 bg-data-track'} style={{ height: `${h}%` }} />
          ))}
        </div>
      </StatTile>
    </div>
  ),
};

