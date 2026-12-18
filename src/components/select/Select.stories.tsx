import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot } from '../status-dot/StatusDot';
import { Select } from './Select';

const meta = {
  title: 'Components/Inputs/Select',
  component: Select,
  args: { size: 'md', 'aria-label': 'Status', children: (<><option>Active</option><option>Paused</option><option>Archived</option></>) },
  parameters: { docs: { description: { component: `**What it is:** a field that picks one value from a list. Figma: Select.

**Use for:** forms and settings with five or more fixed options.

**Never:** use it for two or three options (use Segmented control or Radio); use it for actions (use Menu).

**Checks:** built on the native select, so the open list, keyboard and screen reader support are the platform's. The Figma "open" state is the platform list.` } } },
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithLeading: Story = { args: { leading: <StatusDot tone="success" /> } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex w-overlay-width-sm flex-col gap-12">
      {(['sm', 'md', 'lg'] as const).map((s) => <Select key={s} size={s} aria-label={s}><option>Size {s}</option></Select>)}
      <Select aria-label="error" invalid><option>Error</option></Select>
      <Select aria-label="disabled" disabled><option>Disabled</option></Select>
    </div>
  ),
};
