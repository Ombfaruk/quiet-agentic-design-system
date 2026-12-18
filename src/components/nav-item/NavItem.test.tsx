import { render, screen } from '@testing-library/react';
import { NavItem } from './NavItem';
import { axeViolations } from '../../test/axe';

describe('NavItem', () => {
  it('is a link with its label and count', () => {
    render(<NavItem href="/inbox" icon="inbox" label="Inbox" count={12} />);
    const link = screen.getByRole('link', { name: /Inbox/ });
    expect(link).toHaveAttribute('href', '/inbox');
    expect(link).toHaveTextContent('12');
    expect(link).not.toHaveAttribute('aria-current');
  });

  it('marks the selected page', () => {
    render(<NavItem href="/" label="Home" selected />);
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
  });

  it('drops the icon at level 1', () => {
    const { container } = render(<NavItem href="/a" icon="folder" label="Child" level={1} />);
    expect(container.querySelector('svg')).toBeNull();
    expect(screen.getByRole('link')).toHaveAttribute('data-level', '1');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <nav aria-label="Main">
        <NavItem href="/" icon="home" label="Home" selected />
        <NavItem href="/b" icon="inbox" label="Inbox" count={3} inverse />
      </nav>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
