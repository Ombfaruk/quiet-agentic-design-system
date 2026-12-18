import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MultiValueInput } from './MultiValueInput';

function Controlled(args: React.ComponentProps<typeof MultiValueInput>) {
    const [v, setV] = useState(args.values);
    return <MultiValueInput {...args} values={v} onChange={setV} />;
}

const meta = {
  title: 'Components/Inputs/Multi-value input',
  component: MultiValueInput,
  args: { kind: 'tags', values: [{ value: 'enterprise', label: 'enterprise' }, { value: 'renewal', label: 'renewal' }], onChange: () => {}, placeholder: 'Add tags', 'aria-label': 'Tags' },
  decorators: [(Story) => <div className="w-overlay-width-sm"><Story /></div>],
  render: (args) => <Controlled {...args} />,
  parameters: { docs: { description: { component: `**What it is:** a field that holds several values as tokens. Figma: Multi-value input.

**Use for:** tags, recipients, assignees.

**Never:** use it for a single value (use Input or Select).

**Checks:** Enter or comma adds; Backspace on an empty field removes the last token; each token has a labelled remove button.` } } },
} satisfies Meta<typeof MultiValueInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const People: Story = {
  args: {
    kind: 'people',
    placeholder: 'Add people',
    'aria-label': 'People',
    values: [{ value: 'maya', label: 'Maya Chen', initials: 'MC', tone: 'violet' }, { value: 'leo', label: 'Leo Park', initials: 'LP', tone: 'teal' }],
  },
};
