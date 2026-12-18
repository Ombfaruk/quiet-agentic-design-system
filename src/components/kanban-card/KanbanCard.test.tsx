import { render, screen } from '@testing-library/react';
import { KanbanCard } from './KanbanCard';
import { Badge } from '../badge/Badge';
import { Avatar } from '../avatar/Avatar';
import { axeViolations } from '../../test/axe';

describe('KanbanCard', () => {
  it('shows the title, meta, properties and footer', () => {
    render(
      <KanbanCard
        title="Send revised MSA"
        meta="ACME-142 · Renewal"
        properties={<Badge size="sm" tone="violet">Legal</Badge>}
        priority="high"
        due="Fri"
        assignee={<Avatar initials="MK" name="Maya Kim" size={20} />}
      />,
    );
    expect(screen.getByRole('article')).toHaveTextContent('ACME-142');
    expect(screen.getByRole('heading', { name: 'Send revised MSA' })).toBeInTheDocument();
    expect(screen.getByText('Legal')).toBeInTheDocument();
    expect(screen.getByText('Fri')).toBeInTheDocument();
  });

  it('links the title and shows dragging', () => {
    render(<KanbanCard title="Send revised MSA" href="/t/142" dragging />);
    expect(screen.getByRole('link', { name: 'Send revised MSA' })).toHaveAttribute('href', '/t/142');
    expect(screen.getByRole('article')).toHaveAttribute('data-state', 'dragging');
  });

  it('has no axe violations', async () => {
    const { container } = render(<KanbanCard title="Send revised MSA" meta="ACME-142" priority="urgent" due="Fri" href="#" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
