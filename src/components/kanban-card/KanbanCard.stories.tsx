import type { Meta, StoryObj } from '@storybook/react-vite';
import { KanbanCard } from './KanbanCard';
import { Badge } from '../badge/Badge';
import { Avatar } from '../avatar/Avatar';

const meta = {
  title: 'Components/Data/Kanban card',
  component: KanbanCard,
  args: {
    title: 'Send revised MSA to Brightline',
    meta: 'ACME-142 · Renewal',
    properties: <><Badge size="sm" tone="violet">Legal</Badge><Badge size="sm" tone="warning">Blocked</Badge></>,
    priority: 'high',
    due: 'Fri',
    assignee: <Avatar initials="MK" name="Maya Kim" tone="teal" size={20} />,
    href: '#',
    dragging: false,
  },
  decorators: [(S) => <div className="w-kanban-column-width p-8"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** one item on a board: title, id, a few properties, priority, due date and owner. Figma: Kanban card.

**Use for:** tasks, deals or tickets that move through stages. Drop properties for a short card.

**Never:** put more than three badges on a card; add buttons inside the card (open it instead); show a description paragraph.

**Checks:** an article with the title as a heading. href makes the title a link that covers the card. The priority icon and avatar carry their own names. Board drag and drop needs a keyboard way to move cards too (a "Move to" menu).` } },
  },
} satisfies Meta<typeof KanbanCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  decorators: [(S) => <S />],
  render: (args) => (
    <div className="flex gap-24 p-16">
      <div className="w-kanban-column-width"><KanbanCard {...args} /></div>
      <div className="w-kanban-column-width"><KanbanCard {...args} title="Short card" properties={undefined} meta="ACME-150" /></div>
      <div className="w-kanban-column-width"><KanbanCard {...args} dragging /></div>
    </div>
  ),
};
