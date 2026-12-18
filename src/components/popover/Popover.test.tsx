import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Popover } from './Popover';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

function Example() {
  return (
    <div>
      <Popover title="Filter by owner" trigger={<Button variant="secondary">Owner</Button>} footerActions={<Button size="xs">Apply</Button>}>
        <p>Body</p>
      </Popover>
      <button type="button">Outside</button>
    </div>
  );
}

describe('Popover', () => {
  it('opens as a named dialog and closes with the close button', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Owner' }));
    expect(screen.getByRole('dialog', { name: 'Filter by owner' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Owner' })).toHaveFocus();
  });

  it('closes on Escape and on an outside click', async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Owner' }));
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Owner' }));
    await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders a standalone panel with size', () => {
    render(<Popover size="sm" title="Snooze">Body</Popover>);
    expect(screen.getByRole('dialog').className).toContain('w-popover-width-sm');
  });

  it('has no axe violations when open', async () => {
    const { container } = render(<Example />);
    await userEvent.click(screen.getByRole('button', { name: 'Owner' }));
    expect(await axeViolations(container)).toEqual([]);
  });
});
