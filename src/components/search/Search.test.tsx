import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search } from './Search';
import { axeViolations } from '../../test/axe';

describe('Search', () => {
  it('is a labelled search box', async () => {
    render(<Search placeholder="Search deals" />);
    const box = screen.getByRole('searchbox', { name: 'Search deals' });
    await userEvent.type(box, 'acme');
    expect(box).toHaveValue('acme');
  });

  it('shows shortcut keycaps', () => {
    render(<Search shortcut={['⌘', 'K']} />);
    expect(screen.getByText('⌘').tagName).toBe('KBD');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Search shortcut={['⌘', 'K']} /><Search look="soft" size="sm" /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
