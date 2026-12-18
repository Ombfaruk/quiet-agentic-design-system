import type { Meta, StoryObj } from '@storybook/react-vite';
import { ListRow } from './ListRow';
import { IconTile } from '../icon-tile/IconTile';
import { Icon } from '../../icons';
import { Badge } from '../badge/Badge';

const meta = {
  title: 'Components/Data/List row',
  component: ListRow,
  args: { title: 'Renewal terms from Brightline', meta: 'Jon Reyes · 2 attachments', trailing: 'Oct 31', size: 'md', selected: false, leading: <IconTile icon="mail" size={32} /> },
  decorators: [(S) => <ul aria-label="Inbox" className="w-full max-w-overlay-width-md"><S /></ul>],
  parameters: {
    docs: { description: { component: `**What it is:** one item in a simple list: mail, people, files, search results. Figma: List row.

**Use for:** md (56, follows density) when a second line helps people choose; sm (40) for dense lists where the meta fits beside the title.

**Never:** use it when people need to compare columns (use a Table); put more than one action in trailing; let the title wrap to two lines.

**Checks:** a li, so put rows in a ul with a label. Pass href to make the whole row a link; selected sets aria-current on it.` } },
  },
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <>
      <ListRow href="#" leading={<IconTile icon="mail" size={32} />} title="Renewal terms from Brightline" meta="Jon Reyes · 2 attachments" trailing="Oct 31" />
      <ListRow href="#" selected leading={<IconTile icon="calendar" size={32} tone="info" />} title="Q1 planning" meta="Maya Kim · Tomorrow 10 AM" trailing={<Badge size="sm" tone="info">Invite</Badge>} />
      <ListRow href="#" size="sm" leading={<Icon name="mail" size={16} className="text-icon-secondary" />} title="Invoice 2041" meta="Northwind · paid" trailing="Oct 29" />
      <ListRow href="#" size="sm" leading={<Icon name="mail" size={16} className="text-icon-secondary" />} title="Weekly digest" meta="Product updates" trailing="Oct 28" />
    </>
  ),
};
