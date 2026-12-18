import type { Meta, StoryObj } from '@storybook/react-vite';
import { SuggestionRow } from './SuggestionRow';

const meta = {
  title: 'Components/AI/Suggestion row',
  component: SuggestionRow,
  args: { children: 'Draft a check-in email for each owner' },
  decorators: [(S) => <div className="max-w-message-bubble-max-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** a suggested next question or task under an AI answer. Pressing it sends that text. Figma: Suggestion row.

**Use for:** two or three follow-ups that move the person's task on.

**Never:** show more than three; suggest something the agent can't do; repeat what the person just asked.

**Checks:** a button named by its text. Put the rows in a group with a short heading such as "Next steps".` } },
  },
} satisfies Meta<typeof SuggestionRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const List: Story = {
  render: () => (
    <section aria-label="Next steps">
      <SuggestionRow>Draft a check-in email for each owner</SuggestionRow>
      <SuggestionRow>Show usage for Brightline by team</SuggestionRow>
      <SuggestionRow>Add these renewals to my board</SuggestionRow>
    </section>
  ),
};
