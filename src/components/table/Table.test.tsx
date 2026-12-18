import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Table } from './Table';
import { TableHeaderCell, type TableSort } from '../table-header-cell/TableHeaderCell';
import { TableCell } from '../table-cell/TableCell';
import { TableRow } from '../table-row/TableRow';
import { Badge } from '../badge/Badge';
import { Checkbox } from '../checkbox/Checkbox';
import { axeViolations } from '../../test/axe';

function Demo() {
  const [sort, setSort] = useState<TableSort>('none');
  const [sel, setSel] = useState(false);
  return (
    <Table label="Accounts">
      <thead>
        <tr>
          <TableHeaderCell label={<span className="sr-only">Select</span>} />
          <TableHeaderCell label="Company" sortable sort={sort} onSort={setSort} />
          <TableHeaderCell label="Owner" />
          <TableHeaderCell label="Stage" />
          <TableHeaderCell label="ARR" align="right" />
        </tr>
      </thead>
      <tbody>
        <TableRow selected={sel}>
          <TableCell kind="check"><Checkbox aria-label="Select Brightline" value={sel ? 'on' : 'off'} onChange={(v) => setSel(v === 'on')} /></TableCell>
          <TableCell kind="text-meta" icon="building" text="Brightline Health" meta="brightline.com" />
          <TableCell kind="person" initials="MK" avatarTone="violet" text="Maya Kim" />
          <TableCell kind="status"><Badge size="sm" tone="info">Proposal</Badge></TableCell>
          <TableCell kind="number" text="$48,000" />
        </TableRow>
      </tbody>
    </Table>
  );
}

describe('Table, TableHeaderCell, TableCell, TableRow', () => {
  it('renders a named table with headings and cells', () => {
    render(<Demo />);
    const table = screen.getByRole('table', { name: 'Accounts' });
    expect(within(table).getAllByRole('columnheader')).toHaveLength(5);
    expect(screen.getByRole('cell', { name: /Brightline Health/ })).toHaveTextContent('brightline.com');
    expect(screen.getByRole('cell', { name: '$48,000' })).toHaveClass('text-right');
  });

  it('sorts a column and sets aria-sort', async () => {
    render(<Demo />);
    const th = screen.getByRole('columnheader', { name: /Company/ });
    expect(th).not.toHaveAttribute('aria-sort');
    await userEvent.click(within(th).getByRole('button'));
    expect(th).toHaveAttribute('aria-sort', 'ascending');
    await userEvent.click(within(th).getByRole('button'));
    expect(th).toHaveAttribute('aria-sort', 'descending');
  });

  it('marks the row selected from its checkbox', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Select Brightline' }));
    expect(screen.getAllByRole('row')[1]).toHaveAttribute('data-state', 'selected');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
