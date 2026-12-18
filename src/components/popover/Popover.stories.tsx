import type { Meta, StoryObj } from '@storybook/react-vite';
import { Popover } from './Popover';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { ChoiceRow } from '../choice-row/ChoiceRow';

const owners = ['Maya Chen', 'Omar Faruk', 'Lee Park'];
const body = (
  <div className="flex flex-col gap-8">
    {owners.map((o) => (
      <ChoiceRow key={o} control={<Checkbox value={o === 'Maya Chen' ? 'on' : 'off'} />} label={o} />
    ))}
  </div>
);
const footer = (
  <>
    <Button size="xs" variant="ghost">Clear</Button>
    <Button size="xs">Apply</Button>
  </>
);

const meta = {
  title: 'Components/Containers/Popover',
  component: Popover,
  args: { size: 'md', title: 'Filter by owner', children: body, footerActions: footer, onClose: () => {} },
  parameters: { docs: { description: { component: `**What it is:** a small non-modal panel anchored to a button. Figma: Popover.

**Use for:** quick settings next to what they change: filters, snooze times, share options, column choices.

**Never:** hold a long form or a flow with steps (use Dialog or Drawer); open one popover from another.

**Variants:** sm (width 280) and md (width 360); header and footer are optional.

**Checks:** role dialog named by the title. With trigger it gets aria-expanded, closes on Escape, an outside click or the close button, and returns focus to the trigger. It does not trap focus, so keep it short.` } } },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithTrigger: Story = {
  render: () => (
    <div style={{ minHeight: 260 }}>
      <Popover title="Filter by owner" trigger={<Button variant="secondary" leftIcon="filter">Owner</Button>} footerActions={footer}>
        {body}
      </Popover>
    </div>
  ),
};

export const Small: Story = {
  args: { size: 'sm', title: 'Snooze until', footerActions: undefined, children: <p className="type-body-13-regular text-text-secondary">Tomorrow at 9 AM</p> },
};
