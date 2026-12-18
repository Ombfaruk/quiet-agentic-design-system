import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { axeViolations } from '../../test/axe';

describe('WorkspaceSwitcher', () => {
  it('is a menu button named by the workspace', async () => {
    const onClick = vi.fn();
    render(<WorkspaceSwitcher name="acme studio" plan="Pro plan" onClick={onClick} />);
    const btn = screen.getByRole('button', { name: /acme studio/ });
    expect(btn).toHaveAttribute('aria-haspopup', 'menu');
    expect(btn).toHaveTextContent('A');
    expect(btn).toHaveTextContent('Pro plan');
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('hides the plan when compact', () => {
    render(<WorkspaceSwitcher name="Acme" plan="Pro plan" size="compact" />);
    expect(screen.queryByText('Pro plan')).toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(<WorkspaceSwitcher name="Acme" plan="Pro plan" inverse />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
