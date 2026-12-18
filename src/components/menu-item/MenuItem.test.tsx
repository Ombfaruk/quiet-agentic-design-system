import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MenuItem } from './MenuItem';
import { axeViolations } from '../../test/axe';

const inMenu = (ui: React.ReactNode) => render(<div role="menu" aria-label="Actions">{ui}</div>);

describe('MenuItem', () => {
  it('runs onSelect', async () => {
    const onSelect = vi.fn();
    inMenu(<MenuItem icon="edit" onSelect={onSelect}>Rename</MenuItem>);
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it('does nothing when disabled', async () => {
    const onSelect = vi.fn();
    inMenu(<MenuItem disabled onSelect={onSelect}>Rename</MenuItem>);
    await userEvent.click(screen.getByRole('menuitem'));
    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole('menuitem')).toHaveAttribute('aria-disabled', 'true');
  });

  it('maps kinds to roles and parts', () => {
    inMenu(
      <>
        <MenuItem kind="check" checked>Open</MenuItem>
        <MenuItem kind="submenu">Move to</MenuItem>
        <MenuItem kind="shortcut" shortcut="⌘D">Duplicate</MenuItem>
        <MenuItem kind="danger">Delete</MenuItem>
      </>,
    );
    expect(screen.getByRole('menuitemcheckbox', { name: 'Open' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('menuitem', { name: 'Move to' })).toHaveAttribute('aria-haspopup', 'menu');
    expect(screen.getByText('⌘D')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Delete' }).className).toContain('text-interactive-danger-text');
  });

  it('has no axe violations', async () => {
    const { container } = inMenu(
      <>
        <MenuItem icon="edit">Rename</MenuItem>
        <MenuItem kind="check" checked>Open</MenuItem>
      </>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
