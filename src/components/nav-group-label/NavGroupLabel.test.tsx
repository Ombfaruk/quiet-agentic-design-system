import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NavGroupLabel } from './NavGroupLabel';
import { axeViolations } from '../../test/axe';

describe('NavGroupLabel', () => {
  it('shows the label without a button by default', () => {
    render(<NavGroupLabel label="Projects" />);
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('runs the add action', async () => {
    const onAction = vi.fn();
    render(<NavGroupLabel label="Projects" actionLabel="New project" onAction={onAction} />);
    await userEvent.click(screen.getByRole('button', { name: 'New project' }));
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<NavGroupLabel label="Projects" actionLabel="New project" inverse />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
