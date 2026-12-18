import { render, screen } from '@testing-library/react';
import { ReasoningStep } from './ReasoningStep';
import { axeViolations } from '../../test/axe';

describe('ReasoningStep', () => {
  it('reads out the state before the label', () => {
    render(<ol><ReasoningStep label="Pull renewals" time="2.1s" state="done" /><ReasoningStep label="Score risk" state="running" /></ol>);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('Done: Pull renewals2.1s');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[1]).toHaveTextContent('Running: Score risk');
  });

  it('shows detail and failed state', () => {
    render(<ol><ReasoningStep label="Read CRM" state="failed" detail="Timed out after 30 seconds" /></ol>);
    expect(screen.getByRole('listitem')).toHaveTextContent('Failed: Read CRM');
    expect(screen.getByText('Timed out after 30 seconds')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<ol><ReasoningStep label="A" state="pending" /><ReasoningStep label="B" state="done" time="1s" /></ol>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
