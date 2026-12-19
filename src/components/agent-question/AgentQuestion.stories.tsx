import type { Meta, StoryObj } from '@storybook/react-vite';
import { AgentQuestion } from './AgentQuestion';

const options = [
  { value: 'all', label: 'All 12 renewals', description: 'One email each, drafted today' },
  { value: 'big', label: 'Only the 5 over $100k', description: 'Highest value first' },
  { value: 'pick', label: 'Let me pick', description: 'I’ll show you the list' },
];

const meta = {
  title: 'Components/AI/Agent question',
  component: AgentQuestion,
  args: { question: 'Which renewals should go in the first email batch?', context: 'I found 12 renewals closing before Jan 31.', options, step: 1, total: 2, defaultValue: 'big', onSkip: () => {} },
  parameters: {
    docs: { description: { component: `**What it is:** the agent stops and asks the person to choose before it goes on: numbered options, an optional typed answer, Skip and Continue. Answered folds to one line. Figma: Agent question.

**Use for:** a real fork the agent can't settle alone (scope, audience, which record), asked once, in the chat where the work happens.

**Never:** ask what the agent could look up; offer more than 8 options; pre-pick an option that sends, pays or deletes; leave the answered card open so the thread fills with old questions.

**Checks:** options are radios in a radiogroup named by the question; number keys 1–8 pick and Enter continues (not while typing); Continue stays disabled until there is an answer; the typed answer has its own label; answered is a named region with a Change button.` } },
  },
} satisfies Meta<typeof AgentQuestion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoOther: Story = { args: { allowOther: false, onSkip: undefined, defaultValue: undefined, step: undefined, total: undefined } };

export const Answered: Story = { args: { state: 'answered', answer: 'Only the 5 over $100k', onEdit: () => {} } };
