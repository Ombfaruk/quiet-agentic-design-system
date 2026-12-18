import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Menu, MenuDivider, MenuGroupLabel } from './Menu';
import { MenuItem } from '../menu-item/MenuItem';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

function Example({ onRename = () => {} }: { onRename?: () => void }) {
  return (
    <Menu label="Lead actions" trigger={<Button variant="secondary">Actions</Button>}>
      <MenuItem icon="edit" onSelect={onRename}>Rename</MenuItem>
      <MenuItem icon="copy" disabled>Duplicate</MenuItem>
      <MenuDivider />
      <MenuItem kind="danger" icon="delete">Delete</MenuItem>
    </Menu>
  );
}

describe('Menu', () => {
  it('opens from the trigger and focuses the first item', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Actions' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus());
  });

  it('moves with arrow keys, skipping disabled items, and closes on Escape', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
  });

  it('closes after an item is chosen', async () => {
    const onRename = vi.fn();
    render(<Example onRename={onRename} />);
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.click(screen.getByRole('menuitem', { name: 'Rename' }));
    expect(onRename).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('renders a standalone select menu', () => {
    render(
      <Menu kind="select" label="Stage">
        <MenuGroupLabel>Stage</MenuGroupLabel>
        <MenuItem kind="check" checked>Open</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu', { name: 'Stage' })).toHaveAttribute('data-kind', 'select');
  });

  it('has no axe violations when open', async () => {
    const { container } = render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    expect(await axeViolations(container)).toEqual([]);
  });
});
