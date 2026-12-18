import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Slider } from './Slider';

function Controlled(args: React.ComponentProps<typeof Slider>) {
    const [v, setV] = useState(args.value);
    return <Slider {...args} value={v} onChange={setV} />;
}

const meta = {
  title: 'Components/Inputs/Slider',
  component: Slider,
  args: { value: 60, showValue: true, 'aria-label': 'Confidence threshold' },
  decorators: [(Story) => <div className="w-overlay-width-sm"><Story /></div>],
  render: (args) => <Controlled {...args} />,
  parameters: { docs: { description: { component: `**What it is:** picks a number on a range by dragging. Figma: Slider.

**Use for:** thresholds, volumes and other values where roughly right is fine.

**Never:** use it when the exact number matters (use Input with type number).

**Checks:** a native range input, so arrow keys and screen readers work; \\\`aria-valuetext\\\` reads the formatted value.` } } },
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NoLabel: Story = { args: { showValue: false, value: 25 } };
export const Full: Story = { args: { value: 100 } };
