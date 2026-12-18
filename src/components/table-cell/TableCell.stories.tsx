import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableCell } from './TableCell';
import { Table } from '../table/Table';
import { TableRow } from '../table-row/TableRow';
import { Badge } from '../badge/Badge';
import { Checkbox } from '../checkbox/Checkbox';
import { ProgressBar } from '../progress-bar/ProgressBar';

const meta = {
  title: 'Components/Data/Table cell',
  component: TableCell,
  args: { kind: 'text-meta', text: 'Brightline Health', meta: 'brightline.com', icon: 'building' },
  decorators: [(S) => <Table label="Example" className="w-auto"><tbody><TableRow><S /></TableRow></tbody></Table>],
  parameters: {
    docs: { description: { component: `**What it is:** one cell in a Table row. Kind picks the layout: text, text with meta, person, status, number, check or custom. Figma: Table cell.

**Use for:** text for names, text-meta for a name with a domain or id, person for owners, status for a Badge, number for money and counts (right aligned, tabular figures), check for row selection, custom for anything else (a progress bar).

**Never:** put two Badges or two lines of meta in one cell; put buttons in cells except a final actions column; colour whole cells for status.

**Checks:** a td. Hover and selected colours come from the Table row, not the cell. A check cell's Checkbox needs a name like "Select Brightline".` } },
  },
} satisfies Meta<typeof TableCell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllKinds: Story = {
  decorators: [(S) => <S />],
  render: () => (
    <Table label="Cell kinds" className="w-auto">
      <tbody>
        <TableRow>
          <TableCell kind="check"><Checkbox aria-label="Select row" value="off" /></TableCell>
          <TableCell kind="text" text="Brightline Health" />
          <TableCell kind="text-meta" icon="building" text="Brightline Health" meta="brightline.com" />
          <TableCell kind="person" initials="MK" avatarTone="violet" text="Maya Kim" />
          <TableCell kind="status"><Badge size="sm" tone="info">Proposal</Badge></TableCell>
          <TableCell kind="number" text="$48,000" />
          <TableCell kind="custom"><ProgressBar value={68} size="sm" label="Health" className="w-80" /><span className="type-caption-12-regular text-text-tertiary">68%</span></TableCell>
        </TableRow>
      </tbody>
    </Table>
  ),
};
