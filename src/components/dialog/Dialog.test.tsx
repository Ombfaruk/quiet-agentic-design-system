import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dialog, DialogClose } from './Dialog';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('Dialog', () => {
  it('opens from the trigger and closes with the close button', async () => {
    render(<Dialog trigger={<Button>Open</Button>} title="Invite" description="Add people">Body</Dialog>);
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog', { name: 'Invite' });
    expect(dialog).toHaveAccessibleDescription('Add people');
    expect(dialog).toHaveAttribute('data-size', 'md');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const onOpenChange = vi.fn();
    render(<Dialog defaultOpen title="T" onOpenChange={onOpenChange}>B</Dialog>);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('confirm kind is small, has the icon tile and no close button', () => {
    render(
      <Dialog open kind="confirm" title="Delete file?" description="This can't be undone." footerActions={<DialogClose asChild><Button variant="danger">Delete</Button></DialogClose>} />,
    );
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('data-size', 'sm');
    expect(dialog.querySelector('svg[data-icon="delete"]')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    render(<Dialog open title="Invite" description="Add people" footerActions={<Button>Send</Button>}>Body</Dialog>);
    expect(await axeViolations(document.body)).toEqual([]);
  });
});
