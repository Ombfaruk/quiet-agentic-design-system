import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../components/card/Card';
import { UserMessage } from '../components/user-message/UserMessage';
import { AIMessage } from '../components/ai-message/AIMessage';
import { SourceChip } from '../components/source-chip/SourceChip';
import { MessageActions, type MessageRating } from '../components/message-actions/MessageActions';
import { Plan } from '../components/plan/Plan';
import { ReasoningStep } from '../components/reasoning-step/ReasoningStep';
import { ToolCall, ToolCallGroup } from '../components/tool-call/ToolCall';
import { AgentQuestion } from '../components/agent-question/AgentQuestion';
import { ContextMeter } from '../components/context-meter/ContextMeter';
import { CodeBlock } from '../components/code-block/CodeBlock';
import { DropZone } from '../components/drop-zone/DropZone';
import { FileRow } from '../components/file-row/FileRow';
import { Composer } from '../components/composer/Composer';
import { IconButton } from '../components/icon-button/IconButton';
import { Button } from '../components/button/Button';
import { Badge } from '../components/badge/Badge';
import { Avatar } from '../components/avatar/Avatar';
import { ProgressBar } from '../components/progress-bar/ProgressBar';
import { Metric } from '../components/metric/Metric';
import { Table } from '../components/table/Table';
import { TableHeaderCell } from '../components/table-header-cell/TableHeaderCell';
import { TableRow } from '../components/table-row/TableRow';
import { TableCell } from '../components/table-cell/TableCell';
import { TriggerPill } from '../components/trigger-pill/TriggerPill';
import { NodeCard } from '../components/node-card/NodeCard';
import { Connector } from '../components/connector/Connector';
import { SuggestionRow } from '../components/suggestion-row/SuggestionRow';
import { ArtifactCard } from '../components/artifact-card/ArtifactCard';
import { Toast } from '../components/toast/Toast';

const meta = {
  title: 'Showcase',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `One story told with the system: a revenue team at a made-up company, Brightline, runs a renewals agent. Every card is real components with real words, so you can see what each part is for before you read its page.

**Agents building screens:** copy the parts you need from here, then check each component's contract. The names on this page are made up.` } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-16">
      <h2 className="type-title-18 text-text-primary">{title}</h2>
      <div className="columns-1 gap-16 md:columns-2 xl:columns-3">{children}</div>
    </section>
  );
}
const Tile = ({ children }: { children: ReactNode }) => <div className="mb-16 break-inside-avoid">{children}</div>;

const approvals = [
  { who: 'MK', name: 'Email 5 renewal owners', meta: 'Renewals agent · asked 4 min ago', tone: 'warning' as const, tag: 'Sends email' },
  { who: 'JP', name: 'Give Northwind a 10% discount', meta: 'Pricing agent · asked 22 min ago', tone: 'critical' as const, tag: 'Changes a price' },
  { who: 'AL', name: 'Archive 38 closed-lost deals', meta: 'Clean-up agent · asked 1 h ago', tone: 'neutral' as const, tag: 'Edits records' },
];

function Showcase() {
  const [rating, setRating] = useState<MessageRating>('up');
  const [open, setOpen] = useState(false);
  const [v, setV] = useState('');
  const [answered, setAnswered] = useState(false);
  return (
    <div className="flex min-h-screen flex-col gap-32 bg-surface-canvas px-32 py-32">
      <div className="flex flex-col gap-4">
        <h1 className="type-heading-24 text-text-primary">Showcase</h1>
        <p className="type-body-14-regular text-text-secondary">A renewals agent at Brightline, from the first question to the money it spent.</p>
      </div>

      <Group title="Working with the agent">
        <Tile>
          <Card title="Ask and answer">
            <div className="flex flex-col gap-16">
              <UserMessage>Which renewals are at risk this quarter, and why?</UserMessage>
              <ToolCallGroup time="3.4s">
                <ToolCall name="crm.search" time="1.2s" input='{ "stage": "renewal", "close_before": "2027-01-31" }' result="12 deals · $1.4M" />
                <ToolCall name="usage.compare" time="1.4s" />
                <ToolCall name="support.escalations" time="0.8s" />
              </ToolCallGroup>
              <AIMessage
                status="used 3 tools"
                sources={<><SourceChip index={1} domain="Salesforce" href="#" /><SourceChip index={2} domain="Zendesk" href="#" /></>}
                actions={<MessageActions rating={rating} onRate={setRating} meta="3 tools · 9s" />}
              >
                <p>Three renewals worth $410,000 are at risk. Usage fell in all three over 60 days, and two have open escalations.</p>
              </AIMessage>
            </div>
          </Card>
        </Tile>
        <Tile>
          {answered ? (
            <AgentQuestion state="answered" question="Which renewals should go in the first email batch?" options={[]} answer="Only the 5 over $100k" onEdit={() => setAnswered(false)} />
          ) : (
            <AgentQuestion
              question="Which renewals should go in the first email batch?"
              context="I found 12 renewals closing before Jan 31."
              step={1}
              total={2}
              defaultValue="big"
              options={[
                { value: 'all', label: 'All 12 renewals', description: 'One email each, drafted today' },
                { value: 'big', label: 'Only the 5 over $100k', description: 'Highest value first' },
                { value: 'pick', label: 'Let me pick', description: 'I’ll show you the list' },
              ]}
              onSubmit={() => setAnswered(true)}
              onSkip={() => {}}
            />
          )}
        </Tile>
        <Tile>
          <ToolCall name="email.send" state="approval" input='{ "to": "5 renewal owners", "subject": "Renewal: next steps" }' />
        </Tile>
        <Tile>
          <Plan title="Drafting 5 renewal emails" done={2} total={4} open={open} onOpenChange={setOpen}>
            <ReasoningStep label="Pull the 5 renewals over $100k" time="1.1s" />
            <ReasoningStep label="Read each account’s last QBR notes" time="3.6s" />
            <ReasoningStep label="Draft one email per owner" state="running" />
            <ReasoningStep label="Ask before sending" state="pending" />
          </Plan>
        </Tile>
        <Tile>
          <Card title="Context window" description="Long chats get summarised before they lose early turns.">
            <div className="flex flex-col gap-12">
              <ContextMeter layout="card" used={164_000} limit={200_000} inputTokens={148_900} outputTokens={15_100} cacheRead={96_000} cost="$1.86" />
            </div>
          </Card>
        </Tile>
        <Tile>
          <Composer
            value={v}
            onValueChange={setV}
            onSubmit={() => setV('')}
            placeholder="Ask the renewals agent"
            tools={<><IconButton icon="attach" label="Attach a file" variant="ghost" size="sm" /><ContextMeter used={48_000} limit={200_000} inputTokens={41_200} outputTokens={6_800} cost="$0.42" /></>}
          />
        </Tile>
        <Tile>
          <Card title="What the agent made">
            <div className="flex flex-col gap-12">
              <ArtifactCard kind="doc" layout="inline" title="At-risk renewals brief" meta="Doc · 2 pages · just now" onOpen={() => {}} />
              <div className="flex flex-col">
                <SuggestionRow>Draft a save plan for Northwind</SuggestionRow>
                <SuggestionRow>Show usage for the last 90 days</SuggestionRow>
              </div>
            </div>
          </Card>
        </Tile>
        <Tile>
          <CodeBlock
            language="ts"
            filename="send-renewals.ts"
            code={`// Draft one email per renewal over $100k
import { draftEmail } from './mail';

export async function sendRenewals(deals: Deal[]) {
  const big = deals.filter((d) => d.amount > 100_000);
  for (const deal of big) {
    await draftEmail(deal.owner, 'Renewal: ' + deal.name);
  }
  return big.length;
}`}
          />
        </Tile>
        <Tile>
          <Card title="Add the contracts">
            <div className="flex flex-col gap-12">
              <DropZone accept=".pdf,.docx" maxSize={25 * 1024 * 1024} hint="PDF or DOCX · up to 25 MB" />
              <FileRow name="Brightline_MSA_v3.pdf" meta="2.4 MB · just now" />
              <FileRow name="Northwind_order_form.docx" meta="840 KB" state="uploading" progress={64} />
            </div>
          </Card>
        </Tile>
      </Group>

      <Group title="Approvals and spend">
        <Tile>
          <Card title="Approvals" description="3 waiting on you" headerActions={<Badge tone="warning">3</Badge>}>
            <ul className="flex flex-col gap-12">
              {approvals.map((a) => (
                <li key={a.name} className="flex items-center gap-12">
                  <Avatar initials={a.who} size={32} />
                  <div className="flex min-w-0 flex-1 flex-col gap-4">
                    <span className="truncate type-body-13-medium text-text-primary">{a.name}</span>
                    <span className="truncate type-caption-12-regular text-text-tertiary">{a.meta}</span>
                  </div>
                  <Badge tone={a.tone}>{a.tag}</Badge>
                  <Button variant="secondary" size="xs" aria-label={`Review: ${a.name}`}>Review</Button>
                </li>
              ))}
            </ul>
          </Card>
        </Tile>
        <Tile>
          <Card title="Agent budget" description="December, all agents">
            <div className="flex flex-col gap-12">
              <Metric label="Spent this month" value="$312" meta="of $500 budget" />
              <ProgressBar value={62} label="Budget used" fill />
              <span className="type-caption-12-regular text-text-tertiary">At this pace you’ll reach $468 by Dec 31.</span>
            </div>
          </Card>
        </Tile>
        <Tile>
          <Card title="Agents">
            <Table label="Agents and their cost this month">
              <thead>
                <tr>
                  <TableHeaderCell label="Agent" />
                  <TableHeaderCell label="Status" />
                  <TableHeaderCell label="Cost" align="right" />
                </tr>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell text="Renewals" />
                  <TableCell kind="status"><Badge tone="success">Running</Badge></TableCell>
                  <TableCell kind="number" text="$184" />
                </TableRow>
                <TableRow>
                  <TableCell text="Pricing" />
                  <TableCell kind="status"><Badge tone="warning">Waiting</Badge></TableCell>
                  <TableCell kind="number" text="$96" />
                </TableRow>
                <TableRow>
                  <TableCell text="Clean-up" />
                  <TableCell kind="status"><Badge>Paused</Badge></TableCell>
                  <TableCell kind="number" text="$32" />
                </TableRow>
              </tbody>
            </Table>
          </Card>
        </Tile>
        <Tile>
          <Toast kind="success" actionLabel="Undo" onAction={() => {}}>Sent 5 renewal emails</Toast>
        </Tile>
      </Group>

      <Group title="Automating it">
        <Tile>
          <Card title="Weekly renewals check">
            <div className="flex flex-col items-center">
              <TriggerPill kind="schedule">Every Monday at 9:00</TriggerPill>
              <Connector />
              <NodeCard type="ai" name="Find renewals at risk" summary="Usage down 20% or an open escalation" titleAs="h4" />
              <Connector />
              <NodeCard type="action" name="Ask before emailing owners" summary="Approval from the account lead" titleAs="h4" />
            </div>
          </Card>
        </Tile>
      </Group>
    </div>
  );
}

export const Page: Story = { render: () => <Showcase /> };
