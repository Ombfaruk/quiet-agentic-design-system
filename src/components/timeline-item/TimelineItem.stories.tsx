import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimelineItem } from './TimelineItem';

const meta = {
  title: 'Components/Display/Timeline item',
  component: TimelineItem,
  args: { marker: 'dot', event: 'Invoice sent to Harbor Health', time: '2h ago', last: true },
  parameters: { docs: { description: { component: `**What it is:** one event in an activity feed. Figma: Timeline item.

**Use for:** history and activity on a record: who did what, when, with an optional note.

**Never:** use it outside an ol or ul; mix marker kinds without a reason (pick one per kind of event).

**Checks:** renders an li; wrap items in a list with an accessible name. Markers and the rail are decorative, so the event text must say what happened.` } } },
} satisfies Meta<typeof TimelineItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Feed: Story = {
  render: () => (
    <ol aria-label="Activity" className="m-0 flex w-overlay-width-sm list-none flex-col p-0">
      <TimelineItem event="Invoice created" time="Mon 9:12 AM" />
      <TimelineItem marker="icon" icon="edit" event="Amount changed to $4,800" time="Mon 2:40 PM" />
      <TimelineItem marker="avatar" initials="OF" event="Omar left a note" time="Tue 10:05 AM">
        Waiting on the signed PO before we send it.
      </TimelineItem>
      <TimelineItem marker="icon" icon="check" event="Invoice sent" time="Wed 8:30 AM" last />
    </ol>
  ),
};

