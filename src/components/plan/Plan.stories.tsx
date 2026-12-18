import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plan } from './Plan';
import { ReasoningStep } from '../reasoning-step/ReasoningStep';

const steps = (
  <>
    <ReasoningStep label="Pull renewals closing before Jan 31" time="2.1s" state="done" />
    <ReasoningStep label="Compare product usage over 60 days" time="4.8s" state="done" />
    <ReasoningStep label="Check open support escalations" state="running" />
    <ReasoningStep label="Read the last QBR notes" state="pending" />
    <ReasoningStep label="Write the brief" state="pending" />
  </>
);

const meta = {
  title: 'Components/AI/Plan',
  component: Plan,
  args: { title: 'Finding at-risk renewals', done: 2, total: 5, open: true, onOpenChange: () => {}, children: steps },
  decorators: [(S) => <div className="max-w-message-bubble-max-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** the steps an agent is working through, with a progress bar. It opens and closes. Figma: Plan.

**Use for:** any agent task with three or more steps. Keep it open while running; collapse it once the answer arrives.

**Never:** show a Plan for a one-step answer; let the progress go backwards; hide a failed step inside a closed Plan without saying so in the answer.

**Checks:** the chevron is a button with aria-expanded that controls the step list. The progress bar is named "2 of 5 steps done".` } },
  },
} satisfies Meta<typeof Plan>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live() {
  const [open, setOpen] = useState(true);
  return <Plan title="Finding at-risk renewals" done={2} total={5} open={open} onOpenChange={setOpen}>{steps}</Plan>;
}

export const Playground: Story = { render: () => <Live /> };
export const Collapsed: Story = { args: { open: false } };
