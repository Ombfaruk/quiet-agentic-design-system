import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AIMessage } from './AIMessage';
import { SourceChip } from '../source-chip/SourceChip';
import { MessageActions } from '../message-actions/MessageActions';
import { axeViolations } from '../../test/axe';

describe('AIMessage', () => {
  it('shows name, status, content, sources and actions when done', () => {
    render(
      <AIMessage status="planned 6 steps" sources={<SourceChip index={1} domain="crm" href="#" />} actions={<MessageActions />}>
        <p>3 renewals are at risk.</p>
      </AIMessage>,
    );
    expect(screen.getByRole('article', { name: 'Assistant' })).toHaveTextContent('planned 6 steps');
    expect(screen.getByText('3 renewals are at risk.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Source\s*1\s*:\s*crm$/ })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Message actions' })).toBeInTheDocument();
  });

  it('is busy while streaming and hides actions', () => {
    render(<AIMessage state="streaming" actions={<MessageActions />}><p>3 renewals</p></AIMessage>);
    expect(screen.getByRole('article')).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('img', { name: 'Writing' })).toBeInTheDocument();
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('shows the error with retry', async () => {
    const onRetry = vi.fn();
    render(<AIMessage state="error" error="The CRM didn't answer." onRetry={onRetry} />);
    expect(screen.getByRole('alert')).toHaveTextContent("The CRM didn't answer.");
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<AIMessage status="done" sources={<SourceChip index={1} domain="crm" href="#" />} actions={<MessageActions />}><p>Answer</p></AIMessage>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
