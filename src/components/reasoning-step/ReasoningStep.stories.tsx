import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReasoningStep } from './ReasoningStep';

const meta = {
  title: 'Components/AI/Reasoning step',
  component: ReasoningStep,
  args: { label: 'Pull renewals closing before Jan 31', time: '2.1s', state: 'done' },
  decorators: [(S) => <ol className="flex max-w-message-bubble-max-width flex-col gap-10"><S /></ol>],
  parameters: {
    docs: { description: { component: `**What it is:** one step an agent takes, with its state and how long it took. Figma: Reasoning step.

**Use for:** showing an agent's work as it happens, usually inside a Plan. Add detail for the query it ran or what it found.

**Never:** write steps as the model's inner monologue ("Hmm, let me think"); show more than one running step; hide failed steps.

**Checks:** a li in an ol. The state is read out before the label ("Done: Pull renewals"), and the running step has aria-current="step". The spinner stops when the person prefers reduced motion.` } },
  },
} satisfies Meta<typeof ReasoningStep>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllStates: Story = {
  render: () => (
    <>
      <ReasoningStep label="Pull renewals closing before Jan 31" time="2.1s" state="done" />
      <ReasoningStep label="Compare product usage over 60 days" time="4.8s" state="done" detail="Found 3 accounts with usage down more than 20%" />
      <ReasoningStep label="Check open support escalations" state="running" />
      <ReasoningStep label="Read the last QBR notes" state="pending" />
      <ReasoningStep label="Pull contract terms" time="30s" state="failed" detail="The CRM timed out" />
    </>
  ),
};
