import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableHeaderCell } from './TableHeaderCell';
import { Table } from '../table/Table';

const meta = {
  title: 'Components/Data/Table header cell',
  component: TableHeaderCell,
  args: { label: 'Company', align: 'left', sortable: true, sort: 'none' },
  decorators: [(S) => <Table label="Example" className="w-auto"><thead><tr><S /></tr></thead></Table>],
  parameters: {
    docs: { description: { component: `**What it is:** a column heading in a table. Sortable headings turn into a button with a sort arrow. Figma: Table header cell.

**Use for:** every column of a Table. Align right for numbers so they line up with their cells.

**Never:** sort more than one column at a time; put filters or menus in the heading; write headings longer than two or three words.

**Checks:** a th with scope="col". When sortable, the button sits inside it and the th gets aria-sort (ascending or descending) for the sorted column only.` } },
  },
} satisfies Meta<typeof TableHeaderCell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllStates: Story = {
  decorators: [(S) => <S />],
  render: () => (
    <Table label="Header states" className="w-auto">
      <thead>
        <tr>
          <TableHeaderCell label="Plain" />
          <TableHeaderCell label="Sortable" sortable />
          <TableHeaderCell label="Ascending" sortable sort="asc" />
          <TableHeaderCell label="Descending" sortable sort="desc" />
          <TableHeaderCell label="Amount" align="right" sortable />
        </tr>
      </thead>
    </Table>
  ),
};
