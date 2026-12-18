import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { NodeCard, type NodeType } from './NodeCard';

const meta = {
  title: 'Components/Workflow/Node card',
  component: NodeCard,
  args: { type: 'action', name: 'Send Slack message', summary: '#deals-won · “{{deal.name}} closed for {{deal.amount}}”', meta: 'Last run 2h ago', count: '1,204 runs', onMore: () => {} },
  parameters: {
    docs: { description: { component: `**What it is:** one step on a workflow canvas: trigger, action, AI step, condition or delay. Figma: Node card.

**Use for:** building and reviewing automations. The summary says what the step will do with its current settings; the footer shows how it ran.

**Never:** show raw JSON in the summary; use colour alone for the error (always write what is wrong); put settings inside the card (open a Drawer).

**Checks:** an article named by the step name. With onSelect, the name is a button with aria-pressed that covers the card. The more button sits above it. Errors are written out under the summary.` } },
  },
} satisfies Meta<typeof NodeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const examples: { type: NodeType; name: string; summary: string }[] = [
  { type: 'trigger', name: 'Deal stage changes', summary: 'Pipeline: Enterprise · any stage' },
  { type: 'condition', name: 'Big deal?', summary: 'Deal amount is more than $50,000' },
  { type: 'ai', name: 'Summarise the account', summary: 'Read the last 10 emails and notes, write 3 bullets for the owner' },
  { type: 'action', name: 'Send Slack message', summary: '#deals-won · “{{deal.name}} closed”' },
  { type: 'delay', name: 'Wait 2 days', summary: 'Then continue on business days only' },
];

function Types() {
  const [sel, setSel] = useState('Send Slack message');
  return (
    <div className="flex flex-wrap gap-16">
      {examples.map((e) => (
        <NodeCard key={e.name} {...e} selected={sel === e.name} onSelect={() => setSel(e.name)} onMore={() => {}} meta="Last run 2h ago" count="1,204 runs" />
      ))}
      <NodeCard type="action" name="Post to #deals-won" summary="#deals-won · “{{deal.name}} closed”" error="Slack channel not found" onMore={() => {}} meta="Failed 10 min ago" />
    </div>
  );
}

export const AllTypes: Story = { render: () => <Types /> };
