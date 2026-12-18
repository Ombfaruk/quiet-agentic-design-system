import type { Meta, StoryObj } from '@storybook/react-vite';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from '../kanban-card/KanbanCard';
import { Badge } from '../badge/Badge';
import { Avatar } from '../avatar/Avatar';

const cards = (
  <>
    <KanbanCard href="#" title="Send revised MSA to Brightline" meta="ACME-142 · Renewal" properties={<Badge size="sm" tone="violet">Legal</Badge>} priority="high" due="Fri" assignee={<Avatar initials="MK" name="Maya Kim" tone="teal" size={20} />} />
    <KanbanCard href="#" title="Prep QBR deck" meta="ACME-150" priority="medium" due="Thu" assignee={<Avatar initials="JR" name="Jon Reyes" tone="violet" size={20} />} />
  </>
);

const meta = {
  title: 'Components/Data/Kanban column',
  component: KanbanColumn,
  args: { name: 'In progress', tone: 'neutral', onAdd: () => {}, onMore: () => {}, children: cards },
  parameters: {
    docs: { description: { component: `**What it is:** one stage of a board, with a tinted background, a count and its cards. Figma: Kanban column.

**Use for:** boards of four to six stages. Tone marks the stage kind: neutral for to do and in progress, info for review, warning for blocked, success for done.

**Never:** use more than one warning column; scroll the whole board vertically (each column scrolls on its own); put filters in a column header.

**Checks:** a section named by its heading; cards sit in a list. The add and more buttons are named with the column ("Add card to In progress").` } },
  },
} satisfies Meta<typeof KanbanColumn>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Board: Story = {
  render: () => (
    <div className="flex items-start gap-12 overflow-x-auto">
      <KanbanColumn name="To do" onAdd={() => {}}>{cards}</KanbanColumn>
      <KanbanColumn name="Review" tone="info" onAdd={() => {}}>{cards}</KanbanColumn>
      <KanbanColumn name="Blocked" tone="warning" onAdd={() => {}}><KanbanCard href="#" title="Waiting on legal" meta="ACME-133" priority="urgent" /></KanbanColumn>
      <KanbanColumn name="Done" tone="success" onAdd={() => {}}><KanbanCard href="#" title="Kickoff call" meta="ACME-120" /></KanbanColumn>
    </div>
  ),
};
