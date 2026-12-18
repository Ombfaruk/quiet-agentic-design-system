import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { SegmentedControl, type SegmentOption } from './SegmentedControl';

const options: SegmentOption[] = [{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }, { value: 'calendar', label: 'Calendar', count: 3 }];

function Controlled(args: React.ComponentProps<typeof SegmentedControl>) {
    const [v, setV] = useState(args.value);
    return <SegmentedControl {...args} value={v} onChange={setV} />;
}

const meta = {
  title: 'Components/Actions/Segmented control',
  component: SegmentedControl,
  args: { options, value: 'list', onChange: () => {}, size: 'md', label: 'View' },
  render: (args) => <Controlled {...args} />,
  parameters: { docs: { description: { component: `**What it is:** one choice from two to four options, shown side by side. Figma: Segmented control + Segment.

**Use for:** switching views of the same content (List / Board / Calendar).

**Never:** use it for navigation between pages (use Tab bar) or for more than four options (use Select).

**Checks:** a radiogroup with one tab stop; arrow keys move the choice. Give it a \\\`label\\\`.` } } },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const TwoItems: Story = { args: { options: options.slice(0, 2) } };
export const WithIcons: Story = { args: { options: [{ value: 'list', label: 'List', icon: 'list' }, { value: 'board', label: 'Board', icon: 'grid' }] } };
