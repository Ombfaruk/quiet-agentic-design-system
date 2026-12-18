import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, DialogClose } from './Dialog';
import { Button } from '../button/Button';
import { Input } from '../input/Input';

const meta = {
  title: 'Components/Containers/Dialog',
  component: Dialog,
  args: {
    title: 'Invite teammates',
    description: 'They will get an email with a link to join.',
    trigger: <Button>Open dialog</Button>,
    children: <Input aria-label="Email" placeholder="name@company.com" leadingIcon="mail" />,
    footerActions: (
      <>
        <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
        <Button>Send invite</Button>
      </>
    ),
  },
  parameters: {
    layout: 'centered',
    docs: {
      story: { inline: false, iframeHeight: 420 },
      description: {
        component: `**What it is:** a modal window on top of the page (Radix Dialog). Figma: Dialog / Modal (default, confirm).

**Use for:** a short focused task or a confirmation. \`kind="confirm"\` for destructive confirms: small, icon tile, no close button.

**Never:** stack dialogs; put long forms in a confirm; use it for messages that need no answer (use a toast).

**Checks:** has a title; Escape and the close button close it; focus returns to the trigger. Widths use newPart tokens \`overlay/width-sm|md|lg\` (400/560/720).`,
      },
    },
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultOpen: true } };
export const Large: Story = { args: { size: 'lg' } };
export const Confirm: Story = {
  args: {
    kind: 'confirm',
    title: 'Delete project?',
    description: 'This removes all files for everyone. You can’t undo this.',
    children: undefined,
    trigger: <Button variant="danger">Delete project</Button>,
    footerActions: (
      <>
        <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
        <Button variant="danger">Delete</Button>
      </>
    ),
  },
};
