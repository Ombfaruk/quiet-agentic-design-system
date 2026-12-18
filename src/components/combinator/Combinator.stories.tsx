import type { Meta, StoryObj } from '@storybook/react-vite';
import { Combinator } from './Combinator';

const meta = {
  title: 'Components/Workflow/Combinator',
  component: Combinator,
  args: { op: 'AND' },
  parameters: {
    docs: { description: { component: `**What it is:** a small coloured tag that joins rules and steps: IF, AND, OR, THEN. Figma: Combinator.

**Use for:** the lead of each Condition row, and between steps when a flow is written as text.

**Never:** mix AND and OR in one Condition block (nest a block instead); use other words or lower case.

**Checks:** plain text, so it is read out as part of the rule. Colour only repeats what the word says.` } },
  },
} satisfies Meta<typeof Combinator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const All: Story = {
  render: () => (
    <div className="flex gap-8">
      <Combinator op="IF" />
      <Combinator op="AND" />
      <Combinator op="OR" />
      <Combinator op="THEN" />
    </div>
  ),
};
