import type { Meta, StoryObj } from '@storybook/react-vite';
import { Drawer } from './Drawer';
import { Button } from '../button/Button';
import { IconButton } from '../icon-button/IconButton';
import { PropertyRow } from '../property-row/PropertyRow';

const meta = {
  title: 'Components/Containers/Drawer',
  component: Drawer,
  args: {
    size: 'md',
    title: 'Acme Corp renewal',
    meta: '$84,000 · closes Jan 31 · Maya',
    trigger: <Button>Open drawer</Button>,
    headerActions: (
      <>
        <IconButton icon="external" label="Open in new tab" variant="ghost" size="sm" />
        <IconButton icon="more" label="More actions" variant="ghost" size="sm" />
      </>
    ),
    footerActions: (
      <>
        <Button size="sm" variant="secondary">Close</Button>
        <Button size="sm">Open record</Button>
      </>
    ),
    children: (
      <div className="flex flex-col gap-8">
        <PropertyRow label="Stage">Negotiation</PropertyRow>
        <PropertyRow label="Owner">Maya Chen</PropertyRow>
        <PropertyRow label="Next step">Send revised quote</PropertyRow>
      </div>
    ),
  },
  parameters: { docs: { description: { component: `**What it is:** a panel that slides in from the right to show one record without leaving the list. Figma: Drawer.

**Use for:** previewing or editing a row from a table or board, then going back to the list.

**Never:** use it for a short question (use Dialog); open a drawer from a drawer; put the only save button out of view.

**Variants:** md (width 420) and lg (width 560). Header has a title, one line of meta and up to two icon actions.

**Checks:** built on Radix Dialog: focus is trapped, Escape and the close button close it, the title names it and the meta describes it. Focus returns to the trigger.` } } },
} satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Large: Story = { args: { size: 'lg' } };
