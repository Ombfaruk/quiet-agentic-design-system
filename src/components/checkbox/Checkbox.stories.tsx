import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Checkbox, type CheckboxValue } from './Checkbox';

function Controlled(args: React.ComponentProps<typeof Checkbox>) {
    const [v, setV] = useState<CheckboxValue>(args.value);
    return <Checkbox {...args} value={v} onChange={setV} />;
}

const meta = {
  title: 'Components/Inputs/Checkbox',
  component: Checkbox,
  args: { value: 'off', 'aria-label': 'Select row' },
  render: (args) => <Controlled {...args} />,
  parameters: { docs: { description: { component: `**What it is:** a box that is off, on or mixed. Figma: Checkbox.

**Use for:** picking many items, or one setting that saves with a form. Use mixed for a "select all" over a partial selection.

**Never:** use it for an instant on/off setting (use Switch) or a single choice (use Radio).

**Checks:** a button with role checkbox; Space toggles. Pair it with a visible label (see Choice row).` } } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-12">
      {(['off', 'on', 'mixed'] as const).map((v) => <Checkbox key={v} value={v} aria-label={v} />)}
      {(['off', 'on', 'mixed'] as const).map((v) => <Checkbox key={'d' + v} value={v} aria-label={v} disabled />)}
    </div>
  ),
};
