import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input/Input';
import { Select } from '../select/Select';
import { Field } from './Field';

const meta = {
  title: 'Components/Inputs/Field',
  component: Field,
  args: { label: 'Work email', meta: 'Required', hint: 'We use it to sign you in', children: <Input placeholder="you@company.com" /> },
  parameters: { docs: { description: { component: `**What it is:** a label, a control and a hint, wired together. Figma: Field.

**Use for:** every labelled form control.

**Never:** use the placeholder as the label; hide the error message behind a tooltip.

**Checks:** the label names the control and the hint describes it; \`error\` sets \`invalid\` on the control and turns the hint red with an icon.` } } },
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Error: Story = { args: { error: true, hint: 'That address bounced' } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex w-overlay-width-md flex-col gap-24">
      <Field label="Work email" meta="Required" hint="We use it to sign you in"><Input placeholder="you@company.com" /></Field>
      <Field label="Work email" error hint="That address bounced"><Input defaultValue="maya@acme" /></Field>
      <Field label="Plan" layout="inline" hint="You can change it later"><Select><option>Team</option></Select></Field>
      <Field label="Plan" layout="inline" error hint="Pick a plan"><Select><option>Choose…</option></Select></Field>
    </div>
  ),
};
