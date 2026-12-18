import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ArtifactCard } from './ArtifactCard';
import { axeViolations } from '../../test/axe';

describe('ArtifactCard', () => {
  it('is a named article with an Open button', async () => {
    const onOpen = vi.fn();
    render(<ArtifactCard title="At-risk renewals brief" meta="Doc · 2 pages" onOpen={onOpen} />);
    expect(screen.getByRole('article', { name: 'At-risk renewals brief' })).toHaveAttribute('data-layout', 'card');
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(onOpen).toHaveBeenCalledOnce();
  });

  it('inline has no preview', () => {
    const { container } = render(<ArtifactCard layout="inline" kind="table" title="Renewals" />);
    expect(container.querySelector('[aria-hidden="true"].bg-surface-muted')).toBeNull();
    expect(screen.getByRole('article')).toHaveAttribute('data-kind', 'table');
  });

  it('has no axe violations', async () => {
    const { container } = render(<ArtifactCard kind="email" title="Check-in email" meta="Draft" onOpen={() => {}} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
