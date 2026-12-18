import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConditionRow } from './ConditionRow';

const meta = {
  title: 'Components/Workflow/Condition row',
  component: ConditionRow,
  args: { lead: 'IF', field: 'Deal amount', operator: 'is more than', value: '$50,000', onEdit: () => {}, onRemove: () => {} },
  decorators: [(S) => <div className="max-w-message-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** one rule written as a sentence: IF Deal amount is more than $50,000. Figma: Condition row.

**Use for:** filters, automations and routing rules. Field and value sit on grey chips; the operator reads as plain words.

**Never:** show field ids or operators as symbols (>, ==); put two rules in one row; show an error by colour alone.

**Checks:** the row is a group read as one sentence. With onEdit, field, operator and value are buttons that open their pickers. An error sets aria-invalid, shows its text under the row and is linked with aria-describedby.` } },
  },
} satisfies Meta<typeof ConditionRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <ConditionRow field="Deal amount" operator="is more than" value="$50,000" onEdit={() => {}} onRemove={() => {}} />
      <ConditionRow lead="AND" field="Stage" fieldIcon="flag" operator="is" value="Negotiation" onEdit={() => {}} onRemove={() => {}} />
      <ConditionRow lead="OR" field="Owner" fieldIcon="user" operator="is" value="Maya Kim" onEdit={() => {}} onRemove={() => {}} />
      <ConditionRow lead="AND" field="Close date" fieldIcon="calendar" operator="is before" value="Yesterday" error="Pick a date in the future" onEdit={() => {}} onRemove={() => {}} />
    </div>
  ),
};
