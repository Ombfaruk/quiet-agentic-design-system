import { render, screen } from '@testing-library/react';
import { ListRow } from './ListRow';
import { IconTile } from '../icon-tile/IconTile';
import { axeViolations } from '../../test/axe';

describe('ListRow', () => {
  it('shows title, meta and trailing in a list item', () => {
    render(<ul><ListRow title="Renewal terms" meta="Jon Reyes" trailing="Oct 31" leading={<IconTile icon="mail" size={32} />} /></ul>);
    const item = screen.getByRole('listitem');
    expect(item).toHaveTextContent('Renewal terms');
    expect(item).toHaveTextContent('Jon Reyes');
    expect(item).toHaveTextContent('Oct 31');
    expect(item).toHaveAttribute('data-size', 'md');
  });

  it('links the row and marks it selected', () => {
    render(<ul><ListRow title="Renewal terms" href="/mail/1" selected size="sm" /></ul>);
    expect(screen.getByRole('link', { name: /Renewal terms/ })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('listitem')).toHaveAttribute('data-state', 'selected');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <ul aria-label="Inbox">
        <ListRow title="Renewal terms" meta="Jon Reyes" href="/1" />
        <ListRow title="Q1 plan" meta="Maya Kim" size="sm" />
      </ul>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
