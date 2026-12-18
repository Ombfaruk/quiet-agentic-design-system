import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SplitButton } from './SplitButton';
import { axeViolations } from '../../test/axe';

describe('SplitButton', () => {
  it('fires the main and menu actions separately', async () => {
    const main = vi.fn();
    const menu = vi.fn();
    render(<SplitButton onClick={main} onMenuClick={menu}>Save changes</SplitButton>);
    await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
    await userEvent.click(screen.getByRole('button', { name: 'More options' }));
    expect(main).toHaveBeenCalledOnce();
    expect(menu).toHaveBeenCalledOnce();
  });

  it('disables both parts', () => {
    render(<SplitButton disabled>Save</SplitButton>);
    for (const b of screen.getAllByRole('button')) expect(b).toBeDisabled();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><SplitButton>Save</SplitButton><SplitButton variant="secondary" size="sm">Save</SplitButton></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
