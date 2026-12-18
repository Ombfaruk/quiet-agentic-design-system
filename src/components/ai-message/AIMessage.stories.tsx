import type { Meta, StoryObj } from '@storybook/react-vite';
import { AIMessage } from './AIMessage';
import { SourceChip } from '../source-chip/SourceChip';
import { MessageActions } from '../message-actions/MessageActions';

const content = (
  <>
    <h3 className="type-title-18">3 renewals are at risk</h3>
    <p>Brightline, Northwind and Acme together make up $410,000 of ARR due before January 31. Usage fell in all three over the last 60 days, and two have open support escalations.</p>
  </>
);
const sources = (
  <>
    <SourceChip index={1} domain="Salesforce" href="#" />
    <SourceChip index={2} domain="Zendesk" href="#" />
  </>
);

const meta = {
  title: 'Components/AI/AI message',
  component: AIMessage,
  args: { status: 'planned 6 steps', state: 'done', children: content, sources, actions: <MessageActions meta="Planned 6 steps · 14s" /> },
  parameters: {
    docs: { description: { component: `**What it is:** one answer from the assistant: who answered, what it did, the answer, its sources and its actions. Figma: AI message.

**Use for:** done answers; streaming while text arrives (spinner and caret, no actions yet); error when the agent could not finish (say what failed and offer Retry).

**Never:** show the actions while streaming; hide which sources an answer used; show a raw stack trace as the error.

**Checks:** an article named by the assistant's name. aria-busy is set while streaming so screen readers wait. The error box is role alert. Headings inside use type-title-18; body text uses the 15 reading size.` } },
  },
} satisfies Meta<typeof AIMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Streaming: Story = { args: { state: 'streaming' } };
export const Failed: Story = {
  args: { state: 'error', error: "The CRM didn't answer in 30 seconds, so I couldn't check usage. Try again, or ask about one account.", onRetry: () => {} },
};
