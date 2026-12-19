import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToolCall, ToolCallGroup } from './ToolCall';
import { axeViolations } from '../../test/axe';

const group = (
  <ToolCallGroup time="2.0s">
    <ToolCall name="crm.search" time="1.2s" input='{ "stage": "renewal" }' result="12 deals" />
    <ToolCall name="sheets.read" time="0.8s" />
    <ToolCall name="email.draft" state="running" />
  </ToolCallGroup>
);

describe('ToolCall', () => {
  it('folds the calls into one line and opens them', async () => {
    render(group);
    const summary = screen.getByRole('button', { name: /Used 3 tools/ });
    expect(summary).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('sheets.read')).not.toBeInTheDocument();
    await userEvent.click(summary);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('Running')).toBeInTheDocument();
  });

  it('shows input and result when a call is opened', async () => {
    render(<ToolCall name="crm.search" time="1.2s" input='{ "stage": "renewal" }' result="12 deals" />);
    const toggle = screen.getByRole('button', { name: /crm.search/ });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('12 deals')).toBeInTheDocument();
  });

  it('labels a failed result as the error', () => {
    render(<ToolCall name="email.send" state="failed" result="Mailbox is full" defaultExpanded />);
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('asks before a risky call', async () => {
    const onApprove = vi.fn();
    const onDeny = vi.fn();
    render(<ToolCall name="email.send" state="approval" input='{ "to": "5 owners" }' onApprove={onApprove} onDeny={onDeny} />);
    expect(screen.getByRole('group', { name: 'Approve email.send' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Approve' }));
    await userEvent.click(screen.getByRole('button', { name: 'Deny' }));
    expect(onApprove).toHaveBeenCalledOnce();
    expect(onDeny).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <ToolCallGroup time="2.0s" defaultOpen>
          <ToolCall name="crm.search" time="1.2s" input="{}" result="12 deals" defaultExpanded />
          <ToolCall name="email.draft" state="running" />
        </ToolCallGroup>
        <ToolCall name="email.send" state="approval" input="{}" />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
