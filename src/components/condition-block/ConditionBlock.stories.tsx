import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConditionBlock } from './ConditionBlock';
import { ConditionRow } from '../condition-row/ConditionRow';

const meta = {
  title: 'Components/Workflow/Condition block',
  component: ConditionBlock,
  args: {
    op: 'AND',
    onAdd: () => {},
    onMore: () => {},
    children: (
      <>
        <ConditionRow field="Deal amount" operator="is more than" value="$50,000" onEdit={() => {}} onRemove={() => {}} />
        <ConditionRow lead="AND" field="Stage" fieldIcon="flag" operator="is" value="Negotiation" onEdit={() => {}} onRemove={() => {}} />
        <ConditionRow lead="AND" field="Region" fieldIcon="globe" operator="is" value="EMEA" onEdit={() => {}} onRemove={() => {}} />
      </>
    ),
  },
  decorators: [(S) => <div className="max-w-message-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** a group of Condition rows joined by AND (all must be true) or OR (any can be true). Figma: Condition block.

**Use for:** the rules of a condition step, a filter or a segment. Add a second block for mixed logic.

**Never:** mix AND and OR rows in one block; nest more than two levels; hide "Add condition" when the block is empty.

**Checks:** a group named by its title. The title follows the op unless you pass one. Figma uses "All of these are true" for both ops; code says "Any of these is true" for OR.` } },
  },
} satisfies Meta<typeof ConditionBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AnyOf: Story = {
  args: {
    op: 'OR',
    children: (
      <>
        <ConditionRow field="Plan" operator="is" value="Enterprise" onEdit={() => {}} onRemove={() => {}} />
        <ConditionRow lead="OR" field="Seats" operator="is more than" value="200" onEdit={() => {}} onRemove={() => {}} />
      </>
    ),
  },
};
