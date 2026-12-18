import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Switch } from './Switch';

function Controlled(args: React.ComponentProps<typeof Switch>) {
    const [v, setV] = useState(args.checked);
    return <Switch {...args} checked={v} onChange={setV} />;
}

const meta = {
  title: 'Components/Inputs/Switch',
  component: Switch,
  args: { checked: true, size: 'md', 'aria-label': 'Email notifications' },
  render: (args) => <Controlled {...args} />,
  parameters: { docs: { description: { component: `**What it is:** an on/off setting that applies at once. Figma: Switch.

**Use for:** settings that take effect without a Save button.

**Never:** use it inside a form that needs Save (use Checkbox).

**Checks:** role switch with aria-checked. Pair it with a visible label (see Choice row).` } } },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-12">
      <Switch aria-label="md on" checked /><Switch aria-label="md off" checked={false} />
      <Switch aria-label="sm on" size="sm" checked /><Switch aria-label="sm off" size="sm" checked={false} />
      <Switch aria-label="disabled" checked disabled />
    </div>
  ),
};
