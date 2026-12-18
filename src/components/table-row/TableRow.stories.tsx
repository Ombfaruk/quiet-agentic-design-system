import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TableRow } from './TableRow';
import { Table } from '../table/Table';
import { TableHeaderCell, type TableSort } from '../table-header-cell/TableHeaderCell';
import { TableCell } from '../table-cell/TableCell';
import { Badge, type BadgeTone } from '../badge/Badge';
import { Checkbox } from '../checkbox/Checkbox';
import { ProgressBar } from '../progress-bar/ProgressBar';

type Row = { id: string; name: string; domain: string; owner: string; initials: string; stage: string; tone: BadgeTone; arr: number; health: number };
const rows: Row[] = [
  { id: 'b', name: 'Brightline Health', domain: 'brightline.com', owner: 'Maya Kim', initials: 'MK', stage: 'Proposal', tone: 'info', arr: 48000, health: 68 },
  { id: 'n', name: 'Northwind', domain: 'northwind.io', owner: 'Jon Reyes', initials: 'JR', stage: 'Won', tone: 'success', arr: 120000, health: 91 },
  { id: 'c', name: 'Cobalt Labs', domain: 'cobalt.dev', owner: 'Sara Lin', initials: 'SL', stage: 'At risk', tone: 'warning', arr: 22500, health: 34 },
];

const meta = {
  title: 'Components/Data/Table row',
  component: TableRow,
  args: { selected: false },
  parameters: {
    docs: { description: { component: `**What it is:** a row of Table cells with hover and selected colours. Use it with Table, Table header cell and Table cell. Figma: Table row (example).

**Use for:** records people scan, compare, sort and select: accounts, invoices, tasks.

**Never:** use a table for layout; make rows taller than the density token; hide the selection checkbox once something is selected.

**Checks:** Table needs a label. Selected rows pair a checked Checkbox with selected on the row, so the state is read out, not only shown as colour. Row height follows the density token row/table.` } },
  },
} satisfies Meta<typeof TableRow>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [sel, setSel] = useState<string[]>(['n']);
  const [sort, setSort] = useState<TableSort>('none');
  const list = sort === 'none' ? rows : [...rows].sort((a, b) => (sort === 'asc' ? 1 : -1) * a.name.localeCompare(b.name));
  const all = sel.length === rows.length ? 'on' : sel.length ? 'mixed' : 'off';
  return (
    <Table label="Accounts">
      <thead>
        <tr>
          <TableHeaderCell label={<Checkbox aria-label="Select all" value={all} onChange={(v) => setSel(v === 'on' ? rows.map((r) => r.id) : [])} />} className="w-44" />
          <TableHeaderCell label="Company" sortable sort={sort} onSort={setSort} />
          <TableHeaderCell label="Owner" />
          <TableHeaderCell label="Stage" />
          <TableHeaderCell label="ARR" align="right" />
          <TableHeaderCell label="Health" />
        </tr>
      </thead>
      <tbody>
        {list.map((r) => {
          const on = sel.includes(r.id);
          return (
            <TableRow key={r.id} selected={on}>
              <TableCell kind="check"><Checkbox aria-label={`Select ${r.name}`} value={on ? 'on' : 'off'} onChange={(v) => setSel((s) => (v === 'on' ? [...s, r.id] : s.filter((x) => x !== r.id)))} /></TableCell>
              <TableCell kind="text-meta" icon="building" text={r.name} meta={r.domain} />
              <TableCell kind="person" initials={r.initials} avatarTone="teal" text={r.owner} />
              <TableCell kind="status"><Badge size="sm" tone={r.tone}>{r.stage}</Badge></TableCell>
              <TableCell kind="number" text={`$${r.arr.toLocaleString('en-US')}`} />
              <TableCell kind="custom"><ProgressBar value={r.health} size="sm" label={`${r.name} health`} className="w-80" /><span className="type-caption-12-regular text-text-tertiary">{r.health}%</span></TableCell>
            </TableRow>
          );
        })}
      </tbody>
    </Table>
  );
}

export const Playground: Story = { render: () => <Demo /> };
