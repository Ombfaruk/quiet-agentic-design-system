import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserMessage } from '../components/user-message/UserMessage';
import { AIMessage } from '../components/ai-message/AIMessage';
import { Plan } from '../components/plan/Plan';
import { ReasoningStep } from '../components/reasoning-step/ReasoningStep';
import { SourceChip } from '../components/source-chip/SourceChip';
import { MessageActions, type MessageRating } from '../components/message-actions/MessageActions';
import { ArtifactCard } from '../components/artifact-card/ArtifactCard';
import { SuggestionRow } from '../components/suggestion-row/SuggestionRow';
import { Composer } from '../components/composer/Composer';
import { IconButton } from '../components/icon-button/IconButton';
import { Button } from '../components/button/Button';
import { PromptChip } from '../components/prompt-chip/PromptChip';

const meta = {
  title: 'Patterns/Agent chat',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `How the AI components fit together in one turn: the person's question, the agent's plan, the answer with sources, what it made, next steps, and the composer.

**Order:** User message → Plan (open while running, collapsed after) → AI message → Artifact card → Suggestion rows → Composer.

**Agents building screens:** read AGENTS.md and docs/decision-map.md first. Use these components as they are; if something is missing, add a NewPart and say so in the PR.` } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const tools = (
  <>
    <IconButton icon="attach" label="Attach a file" variant="ghost" size="sm" />
    <IconButton icon="at" label="Mention a person or record" variant="ghost" size="sm" />
    <Button variant="ghost" size="sm" leftIcon="globe">Research</Button>
  </>
);

function Turn() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<MessageRating>(null);
  const [v, setV] = useState('');
  return (
    <div className="flex min-h-screen flex-col items-center bg-surface-canvas px-24 py-32">
      <div className="flex w-full max-w-message-width flex-col gap-24">
        <UserMessage>Which renewals are at risk this quarter, and why?</UserMessage>
        <Plan title="Found 3 at-risk renewals" done={5} total={5} open={open} onOpenChange={setOpen}>
          <ReasoningStep label="Pull renewals closing before Jan 31" time="2.1s" />
          <ReasoningStep label="Compare product usage over 60 days" time="4.8s" />
          <ReasoningStep label="Check open support escalations" time="3.2s" />
          <ReasoningStep label="Read the last QBR notes" time="2.9s" />
          <ReasoningStep label="Write the brief" time="1.4s" />
        </Plan>
        <AIMessage
          status="planned 5 steps"
          sources={<><SourceChip index={1} domain="Salesforce" href="#" /><SourceChip index={2} domain="Zendesk" href="#" /></>}
          actions={<MessageActions rating={rating} onRate={setRating} meta="5 steps · 14s" />}
        >
          <h3 className="type-title-18">3 renewals are at risk</h3>
          <p>Brightline, Northwind and Acme make up $410,000 of ARR due before January 31. Usage fell in all three over the last 60 days, and two have open escalations.</p>
          <ArtifactCard kind="doc" title="At-risk renewals brief" meta="Doc · 2 pages · just now" onOpen={() => {}} />
        </AIMessage>
        <section aria-label="Next steps">
          <SuggestionRow>Draft a check-in email for each owner</SuggestionRow>
          <SuggestionRow>Show usage for Brightline by team</SuggestionRow>
        </section>
        <Composer value={v} onValueChange={setV} onSubmit={() => setV('')} placeholder="Ask a follow-up" tools={tools} />
      </div>
    </div>
  );
}

function Start() {
  const [v, setV] = useState('');
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-24 bg-surface-canvas px-24 py-32">
      <h1 className="type-heading-28 text-text-primary">What should we work on?</h1>
      <Composer value={v} onValueChange={setV} onSubmit={() => setV('')} placeholder="Ask about your pipeline, or type / for commands" tools={tools} />
      <div className="flex max-w-composer-max-width flex-wrap justify-center gap-8">
        <PromptChip icon="chart" prompt="Summarise pipeline changes this week" meta="Uses Salesforce and Gong" onClick={() => setV('Summarise pipeline changes this week')} />
        <PromptChip icon="calendar" prompt="Prep me for tomorrow's meetings" meta="Uses Calendar" onClick={() => setV("Prep me for tomorrow's meetings")} />
        <PromptChip icon="flag" prompt="Find renewals at risk this quarter" onClick={() => setV('Find renewals at risk this quarter')} />
      </div>
    </div>
  );
}

export const OneTurn: Story = { render: () => <Turn /> };
export const EmptyStart: Story = { render: () => <Start /> };
