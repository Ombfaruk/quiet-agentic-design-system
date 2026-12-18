import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CommandPalette, type CommandGroup } from './CommandPalette';
import { axeViolations } from '../../test/axe';

const groups: CommandGroup[] = [
  { label: 'Records', items: [{ id: 'acme', label: 'Acme Corp', icon: 'building' }, { id: 'renew', label: 'Acme renewal', icon: 'dollar' }] },
  { label: 'Actions', items: [{ id: 'lead', label: 'Create lead', icon: 'plus', shortcut: 'C' }] },
];

describe('CommandPalette', () => {
  it('filters by the query and shows the empty state', async () => {
    render(<CommandPalette groups={groups} emptyHint="Try a record name" />);
    const box = screen.getByRole('combobox', { name: 'Search commands' });
    await userEvent.type(box, 'acme');
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await userEvent.type(box, 'zzz');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByText('No results for “acmezzz”')).toBeInTheDocument();
  });

  it('moves the active option with arrows and selects with Enter', async () => {
    const onSelect = vi.fn();
    render(<CommandPalette groups={groups} onSelect={onSelect} />);
    const box = screen.getByRole('combobox');
    await userEvent.click(box);
    expect(screen.getAllByRole('option')[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    const third = screen.getAllByRole('option')[2];
    expect(box).toHaveAttribute('aria-activedescendant', third?.id);
    await userEvent.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'lead' }));
  });

  it('keeps server results when filter is off', async () => {
    render(<CommandPalette groups={groups} filter={false} query="nothing matches" />);
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('has no axe violations', async () => {
    const { container } = render(<CommandPalette groups={groups} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
