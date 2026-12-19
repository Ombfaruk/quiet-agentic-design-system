import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToolCall, ToolCallGroup } from './ToolCall';

const meta = {
  title: 'Components/AI/Tool call',
  component: ToolCall,
  args: { name: 'crm.search', time: '1.2s', state: 'done', input: '{ "stage": "renewal", "close_before": "2027-01-31" }', result: '12 deals · $1.4M total' },
  decorators: [(S) => <div className="max-w-tool-call-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** what the agent ran: each tool call with its state, time, input and result. ToolCallGroup folds a turn's calls into one line, "Used 3 tools". The approval state stops before a call and asks. Figma: Tool call.

**Use for:** under an AI message, to show what the agent read and changed; approval before a call that sends, pays, deletes or reaches other people.

**Never:** open every call by default (keep the group collapsed when the answer is done); ask for approval on read-only calls; hide a failed call; show raw secrets or tokens in the input.

**Checks:** the summary and each call name are buttons with aria-expanded and aria-controls; state is in text for screen readers (Done, Running, Failed), not only the icon; approval is a named group with Deny and Approve buttons; a failed result is labelled Error.` } },
  },
} satisfies Meta<typeof ToolCall>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Group: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-16">
      <ToolCallGroup time="2.0s">
        <ToolCall name="crm.search" time="1.2s" />
        <ToolCall name="sheets.read" time="0.8s" />
        <ToolCall name="email.draft" state="running" />
      </ToolCallGroup>
      <ToolCallGroup time="2.0s" defaultOpen>
        <ToolCall name="crm.search" time="1.2s" input='{ "stage": "renewal", "close_before": "2027-01-31" }' result="12 deals · $1.4M total" defaultExpanded />
        <ToolCall name="sheets.read" time="0.8s" />
        <ToolCall name="email.draft" state="running" />
      </ToolCallGroup>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <ToolCall name="crm.search" time="1.2s" />
      <ToolCall name="email.draft" state="running" />
      <ToolCall name="email.send" state="failed" time="0.4s" result="The mailbox is full." defaultExpanded />
    </div>
  ),
};

export const Approval: Story = {
  args: { name: 'email.send', state: 'approval', input: '{ "to": "5 renewal owners", "subject": "Renewal: next steps" }', result: undefined, time: undefined },
};
