import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconRailItem } from './IconRailItem';
import { axeViolations } from '../../test/axe';

describe('IconRailItem', () => {
  it('is a named link that marks the current page', () => {
    render(<IconRailItem href="/" icon="home" label="Home" selected />);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows the label as a tooltip on hover', async () => {
    render(<IconRailItem href="/i" icon="inbox" label="Inbox" />);
    await userEvent.hover(screen.getByRole('link'));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Inbox');
  });

  it('shows the badge dot', () => {
    const { container } = render(<IconRailItem href="/i" icon="inbox" label="Inbox, 3 unread" badge tooltip={false} />);
    expect(container.querySelector('[data-badge]')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <nav aria-label="Apps">
        <IconRailItem href="/" icon="home" label="Home" selected />
        <IconRailItem href="/i" icon="inbox" label="Inbox" badge inverse />
      </nav>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
