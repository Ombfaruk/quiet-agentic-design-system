import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusDot } from '../status-dot/StatusDot';
import { FilterChip } from './FilterChip';

const meta = {
  title: 'Components/Actions/Filter chip',
  component: FilterChip,
  args: { field: 'Status', size: 'md' },
  parameters: { docs: { description: { component: `**What it is:** a chip that adds a filter, then shows its value. Figma: Filter chip.

**Use for:** filter bars above tables, lists and boards.

**Never:** put several values in one chip without a count ("Open +2").

**Checks:** the clear button has its own label. Wire the main button to a Menu or Popover that picks the value.` } } },
} satisfies Meta<typeof FilterChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Set: Story = { args: { value: (<><StatusDot tone="info" size={6} />Open</>), onClear: () => {} } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <FilterChip field="Status" />
      <FilterChip field="Status" value={<><StatusDot tone="info" size={6} />Open</>} onClear={() => {}} />
      <FilterChip field="Owner" size="sm" />
      <FilterChip field="Owner" size="sm" value="Maya" onClear={() => {}} />
    </div>
  ),
};
