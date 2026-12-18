import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TriggerPill } from '../components/trigger-pill/TriggerPill';
import { NodeCard } from '../components/node-card/NodeCard';
import { Connector } from '../components/connector/Connector';
import { ConditionBlock } from '../components/condition-block/ConditionBlock';
import { ConditionRow } from '../components/condition-row/ConditionRow';
import { PageHeader } from '../components/page-header/PageHeader';
import { Badge } from '../components/badge/Badge';
import { Button } from '../components/button/Button';

const meta = {
  title: 'Patterns/Workflow builder',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `How the Workflow components fit together: a tool Page header, the trigger pill, Node cards joined by Connectors, an error on one step, and the selected step's rules in a Condition block.

**Order:** Trigger pill → Connector (add) → Node card → Connector (add) → Node card. Use Connector (branch) where a condition splits the flow.

**Agents building screens:** keep the flow vertical, one Node card per step, and open settings in a Drawer rather than inside the card.` } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Builder() {
  const [sel, setSel] = useState('Big deal?');
  return (
    <div className="flex min-h-screen flex-col bg-surface-canvas">
      <PageHeader
        kind="tool"
        title="Big deal alerts"
        badge={<Badge size="sm" tone="success">Live</Badge>}
        meta="Edited 5 min ago by Maya Kim"
        actions={<><Button variant="secondary" size="xs">Test run</Button><Button size="xs">Publish</Button></>}
      />
      <div className="flex flex-1 items-start justify-center gap-40 px-24 py-32">
        <div className="flex flex-col items-center">
          <TriggerPill>Deal stage changes</TriggerPill>
          <Connector kind="add" addLabel="Add a step after the trigger" />
          <NodeCard titleAs="h2" type="condition" name="Big deal?" summary="Deal amount is more than $50,000" selected={sel === 'Big deal?'} onSelect={() => setSel('Big deal?')} onMore={() => {}} meta="Last run 2h ago" count="1,204 runs" />
          <Connector kind="add" addLabel="Add a step after Big deal?" />
          <NodeCard titleAs="h2" type="ai" name="Summarise the account" summary="Read the last 10 emails and notes, write 3 bullets for the owner" selected={sel === 'Summarise the account'} onSelect={() => setSel('Summarise the account')} onMore={() => {}} />
          <Connector kind="add" addLabel="Add a step after Summarise the account" />
          <NodeCard titleAs="h2" type="action" name="Post to #deals-won" summary="#deals-won · “{{deal.name}} is over $50k”" error="Slack channel not found" selected={sel === 'Post to #deals-won'} onSelect={() => setSel('Post to #deals-won')} onMore={() => {}} />
        </div>
        <aside aria-label="Step settings" className="flex w-full max-w-message-width flex-col gap-12">
          <h2 className="type-title-16 text-text-primary">{sel}</h2>
          <ConditionBlock onAdd={() => {}} onMore={() => {}}>
            <ConditionRow field="Deal amount" operator="is more than" value="$50,000" onEdit={() => {}} onRemove={() => {}} />
            <ConditionRow lead="AND" field="Stage" fieldIcon="flag" operator="is" value="Negotiation" onEdit={() => {}} onRemove={() => {}} />
          </ConditionBlock>
        </aside>
      </div>
    </div>
  );
}

export const Editing: Story = { render: () => <Builder /> };
