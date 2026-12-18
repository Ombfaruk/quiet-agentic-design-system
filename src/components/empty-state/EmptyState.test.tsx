import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('EmptyState', () => {
  it('shows title, description and actions', () => {
    render(<EmptyState title="No invoices yet" description="Create one to get paid." actions={<Button>New invoice</Button>} />);
    expect(screen.getByText('No invoices yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New invoice' })).toBeInTheDocument();
  });

  it('announces errors and sizes the title for pages', () => {
    render(<EmptyState kind="error" size="page" title="Couldn't load invoices" />);
    expect(screen.getByRole('alert')).toHaveAttribute('data-kind', 'error');
    expect(screen.getByText("Couldn't load invoices").className).toContain('type-title-16');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <EmptyState title="No results" kind="no-results" description="Try other words." />
        <EmptyState title="Nothing here" size="page" actions={<Button>Create</Button>} />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
