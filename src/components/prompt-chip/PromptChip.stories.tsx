import type { Meta, StoryObj } from '@storybook/react-vite';
import { PromptChip } from './PromptChip';

const meta = {
  title: 'Components/AI/Prompt chip',
  component: PromptChip,
  args: { icon: 'chart', prompt: 'Summarise pipeline changes this week', meta: 'Uses Salesforce and Gong' },
  parameters: {
    docs: { description: { component: `**What it is:** a starter prompt on an empty chat. Pressing it fills in or sends the prompt. Figma: Prompt chip.

**Use for:** three or four examples of real work the agent can do with the person's connected tools. Meta says which tools it uses.

**Never:** show generic prompts ("Tell me a joke"); show more than four; keep them once the chat has started.

**Checks:** a button named by its prompt. Prompts clamp at two lines, so keep them short enough to read whole.` } },
  },
} satisfies Meta<typeof PromptChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Grid: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      <PromptChip icon="chart" prompt="Summarise pipeline changes this week" meta="Uses Salesforce and Gong" />
      <PromptChip icon="calendar" prompt="Prep me for tomorrow's meetings" meta="Uses Calendar and Notion" />
      <PromptChip icon="mail" prompt="Which customers haven't replied in a week?" />
      <PromptChip icon="flag" prompt="Find renewals at risk this quarter" />
    </div>
  ),
};
