import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip } from './Tooltip';
import { axeViolations } from '../../test/axe';

describe('Tooltip', () => {
  it('shows on hover and describes the trigger', async () => {
    render(<Tooltip content="Archive"><button type="button">A</button></Tooltip>);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    await userEvent.hover(screen.getByRole('button'));
    const tip = screen.getByRole('tooltip');
    expect(screen.getByRole('button')).toHaveAttribute('aria-describedby', tip.id);
    await userEvent.unhover(screen.getByRole('button'));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows on focus and hides on Escape', async () => {
    render(<Tooltip kind="shortcut" shortcut="E" content="Archive"><button type="button">A</button></Tooltip>);
    await userEvent.tab();
    expect(screen.getByRole('tooltip')).toHaveTextContent('ArchiveE');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('renders the rich kind with a title', () => {
    render(<Tooltip open kind="rich" title="Win rate" content="Deals won out of deals closed."><button type="button">?</button></Tooltip>);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Win rate');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Tooltip open content="Archive"><button type="button">A</button></Tooltip>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
