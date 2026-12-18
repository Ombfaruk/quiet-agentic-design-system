import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { GroupHeader } from './GroupHeader';
import { ListRow } from '../list-row/ListRow';

const meta = {
  title: 'Components/Data/Group header',
  component: GroupHeader,
  args: { label: 'Due this week', count: 6, dotTone: 'warning', look: 'plain', open: true, onOpenChange: () => {}, actionLabel: 'Add task to Due this week' },
  decorators: [(S) => <div className="max-w-overlay-width-md"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** a header that opens and closes a group of rows, with a count and an optional add button. Figma: Group header.

**Use for:** grouping a list, table or board by status, date or owner. plain sits inside a list; tinted separates groups on a page.

**Never:** nest groups more than one level; hide the count; use it as a page section heading.

**Checks:** the toggle is a button with aria-expanded; pass controls with the id of the rows. The add button needs a full name ("Add task to Due this week").` } },
  },
} satisfies Meta<typeof GroupHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function Grouped({ look }: { look: 'plain' | 'tinted' }) {
  const [open, setOpen] = useState({ a: true, b: false });
  return (
    <div className="flex flex-col gap-4">
      <GroupHeader look={look} label="Due this week" count={2} dotTone="warning" open={open.a} onOpenChange={(v) => setOpen((o) => ({ ...o, a: v }))} controls={`${look}-a`} actionLabel="Add task to Due this week" />
      <ul id={`${look}-a`} hidden={!open.a}>
        <ListRow size="sm" title="Send revised MSA" meta="Brightline" trailing="Fri" />
        <ListRow size="sm" title="Prep QBR deck" meta="Northwind" trailing="Thu" />
      </ul>
      <GroupHeader look={look} label="Later" count={4} dotTone="neutral" open={open.b} onOpenChange={(v) => setOpen((o) => ({ ...o, b: v }))} controls={`${look}-b`} />
      <ul id={`${look}-b`} hidden={!open.b}>
        <ListRow size="sm" title="Audit renewal list" meta="Ops" trailing="Nov 12" />
      </ul>
    </div>
  );
}

export const Plain: Story = { render: () => <Grouped look="plain" /> };
export const Tinted: Story = { render: () => <Grouped look="tinted" /> };
