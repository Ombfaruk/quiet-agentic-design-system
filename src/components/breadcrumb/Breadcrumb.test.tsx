import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Breadcrumb } from './Breadcrumb';
import { axeViolations } from '../../test/axe';

const items = [
  { label: 'Settings', href: '/settings', icon: 'settings' as const },
  { label: 'Members', href: '/settings/members' },
  { label: 'Jane Doe' },
];

describe('Breadcrumb', () => {
  it('links the parents and marks the current page', () => {
    render(<Breadcrumb items={items} />);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings');
    expect(screen.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(screen.getByText('Jane Doe')).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByRole('link', { name: 'Jane Doe' })).toBeNull();
  });

  it('opens the sibling menu', async () => {
    const onMenu = vi.fn();
    render(<Breadcrumb items={items.slice(1)} menuLabel="Other members" onMenu={onMenu} />);
    await userEvent.click(screen.getByRole('button', { name: 'Other members' }));
    expect(onMenu).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Breadcrumb items={items} menuLabel="Other members" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
