import type { Meta, StoryObj } from '@storybook/react-vite';
import { PropertyRow } from './PropertyRow';
import { Avatar } from '../avatar/Avatar';
import { Badge } from '../badge/Badge';

const meta = {
  title: 'Components/Display/Property row',
  component: PropertyRow,
  args: { layout: 'inline', label: 'Owner', icon: 'user', children: 'Omar Faruk' },
  parameters: { docs: { description: { component: `**What it is:** a label and its value. Figma: Property row.

**Use for:** detail side panels and record headers: owner, status, due date, tags.

**Never:** use it for form inputs that need a visible label above them (use Field); let labels wrap to two lines.

**Checks:** each row is a group named by its label. The 120 label column is \`property-row/label-width\` (NewPart).` } } },
} satisfies Meta<typeof PropertyRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const DetailPanel: Story = {
  render: () => (
    <div className="flex w-overlay-width-sm flex-col">
      <PropertyRow label="Owner" icon="user"><Avatar initials="OF" name="Omar Faruk" size={20} tone="info" /> Omar Faruk</PropertyRow>
      <PropertyRow label="Status" icon="success"><Badge tone="success">Active</Badge></PropertyRow>
      <PropertyRow label="Due" icon="edit">Friday, Dec 20</PropertyRow>
      <PropertyRow label="Notes" layout="stacked">Waiting on the signed contract from finance.</PropertyRow>
    </div>
  ),
};

