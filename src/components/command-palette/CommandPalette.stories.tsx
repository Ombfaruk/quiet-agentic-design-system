import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CommandPalette, type CommandGroup } from './CommandPalette';
import { Dialog } from '../dialog/Dialog';
import { Button } from '../button/Button';

const groups: CommandGroup[] = [
  {
    label: 'Records',
    items: [
      { id: 'acme', label: 'Acme Corp', icon: 'building' },
      { id: 'acme-renewal', label: 'Acme renewal · Negotiation', icon: 'dollar' },
    ],
  },
  {
    label: 'Actions',
    items: [
      { id: 'lead', label: 'Create lead', icon: 'plus', shortcut: 'C' },
      { id: 'ask', label: 'Ask AI about Acme', icon: 'sparkles', shortcut: '⌘J', keywords: ['assistant'] },
    ],
  },
];

const meta = {
  title: 'Components/Containers/Command palette',
  component: CommandPalette,
  args: { groups, defaultQuery: 'acme', emptyHint: 'Try a record name, or press ⌘J to ask AI', hints: [{ keys: '↵', label: 'Open' }, { keys: '↑↓', label: 'Move' }, { keys: '⌘J', label: 'Ask AI' }] },
  parameters: { docs: { description: { component: `**What it is:** a search box that finds records and runs actions from the keyboard. Figma: Command palette.

**Use for:** jumping to any record or command with ⌘K, and handing a question to AI when nothing matches.

**Never:** make it the only way to reach a feature; show more than about eight results per group.

**States:** results and empty. Items come in labelled groups with an optional icon and shortcut. Turn filter off when results come from a server.

**Checks:** the input is a combobox that controls a listbox; arrow keys move aria-activedescendant and Enter chooses. The empty state is a status message. Put it inside a Dialog to open it with a shortcut.` } } },
} satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Empty: Story = { args: { defaultQuery: 'quarterly board deck' } };

function InDialogExample() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen} trigger={<Button variant="secondary">Open with ⌘K</Button>} title="Command palette" size="lg">
      <CommandPalette groups={groups} onSelect={() => setOpen(false)} className="w-full border-0 shadow-none" />
    </Dialog>
  );
}

export const InDialog: Story = { render: () => <InDialogExample /> };
