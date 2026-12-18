import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageActions, type MessageRating } from './MessageActions';

const meta = {
  title: 'Components/AI/Message actions',
  component: MessageActions,
  args: { rating: null, meta: 'Planned 6 steps · 14s' },
  parameters: {
    docs: { description: { component: `**What it is:** the row under an AI answer: copy, rate up, rate down, regenerate, and a short note of what the agent did. Figma: Message actions.

**Use for:** every finished AI message. The meta line tells people how much work went into the answer.

**Never:** show it while the answer is still streaming; add more than these four actions (put the rest in a menu); hide the rating once given.

**Checks:** a group named "Message actions". Rate buttons use aria-pressed; pressing the same one again clears it. Every button has a name.` } },
  },
} satisfies Meta<typeof MessageActions>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live() {
  const [r, setR] = useState<MessageRating>(null);
  return <MessageActions rating={r} onRate={setR} meta="Planned 6 steps · 14s" />;
}

export const Playground: Story = { render: () => <Live /> };

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <MessageActions meta="Planned 6 steps · 14s" />
      <MessageActions rating="up" />
      <MessageActions rating="down" />
    </div>
  ),
};
