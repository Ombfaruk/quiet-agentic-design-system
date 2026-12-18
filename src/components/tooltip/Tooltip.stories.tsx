import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from './Tooltip';
import { IconButton } from '../icon-button/IconButton';

const meta = {
  title: 'Components/Containers/Tooltip',
  component: Tooltip,
  args: { kind: 'plain', content: 'Archive', open: true, children: <IconButton icon="archive" label="Archive" variant="ghost" /> },
  decorators: [(Story) => <div className="pt-80"><Story /></div>],
  parameters: { docs: { description: { component: `**What it is:** a small dark label shown on hover and keyboard focus. Figma: Tooltip.

**Use for:** naming icon-only buttons, showing a shortcut, explaining a metric in one or two sentences (rich).

**Never:** hide information the person needs to finish a task; put links or buttons in it; use it on disabled elements that cannot get focus.

**Variants:** plain, shortcut (with an inverse Keycap) and rich (title and wrapped text, width 240).

**Checks:** the tooltip has role tooltip and the trigger gets aria-describedby while it is open. Escape hides it. The trigger still needs its own accessible name.` } } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllKinds: Story = {
  render: () => (
    <div className="flex">
      <div className="flex w-tooltip-width-rich justify-center">
        <Tooltip open content="Archive">
          <IconButton icon="archive" label="Archive" variant="ghost" />
        </Tooltip>
      </div>
      <div className="flex w-tooltip-width-rich justify-center">
        <Tooltip open kind="shortcut" shortcut="E" content="Archive">
          <IconButton icon="archive" label="Archive with shortcut" variant="ghost" />
        </Tooltip>
      </div>
      <div className="flex w-tooltip-width-rich justify-center">
        <Tooltip open kind="rich" title="Win rate" content="Deals won out of all deals closed in the last 90 days.">
          <IconButton icon="info" label="About win rate" variant="ghost" />
        </Tooltip>
      </div>
    </div>
  ),
};

export const OnHover: Story = {
  args: { open: undefined, content: 'Hover or tab to me' },
};
