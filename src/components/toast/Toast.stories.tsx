import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const meta = {
  title: 'Components/Containers/Toast',
  component: Toast,
  args: { kind: 'default', children: 'Lead moved to Negotiation', actionLabel: 'Undo', onClose: () => {} },
  parameters: { docs: { description: { component: `**What it is:** a short dark message that confirms what just happened. Figma: Toast.

**Use for:** confirming an action, offering Undo, showing that a background job started or failed.

**Never:** ask a question or hold a form; carry information the person must read later; show more than three at once.

**Variants:** default, success, error (role alert) and loading (spinning icon, aria-busy).

**Checks:** default kinds use role status so screen readers read them politely. Stack toasts bottom-right with gap-8 and remove them after about five seconds, unless there is an action.` } } },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllKinds: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Toast actionLabel="Undo" onClose={() => {}}>Lead moved to Negotiation</Toast>
      <Toast kind="success" onClose={() => {}}>Invoice sent to Acme Corp</Toast>
      <Toast kind="error" actionLabel="Retry" onClose={() => {}}>Couldn't sync 3 contacts</Toast>
      <Toast kind="loading">Importing 1,240 contacts</Toast>
    </div>
  ),
};
