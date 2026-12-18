import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuItem } from './MenuItem';

const meta = {
  title: 'Components/Containers/Menu item',
  component: MenuItem,
  args: { kind: 'default', icon: 'edit', children: 'Rename', shortcut: '⌘D', checked: true, disabled: false },
  decorators: [
    (Story) => (
      <div role="menu" aria-label="Example" className="w-menu-width">
        <Story />
      </div>
    ),
  ],
  parameters: { docs: { description: { component: `**What it is:** one row in a Menu or Command palette. Figma: Menu item.

**Use for:** a single action or choice, with an optional icon, shortcut, check mark or submenu arrow.

**Never:** use it outside a Menu (it needs a parent with role menu); put two actions in one row; write labels longer than three words.

**Variants:** default, shortcut, check (role menuitemcheckbox), submenu (aria-haspopup) and danger. States: hover, focus and disabled (aria-disabled).

**Checks:** items are not in the page tab order; the Menu moves focus with arrow keys. Choosing an item closes its Menu unless keepOpen is set.` } } },
} satisfies Meta<typeof MenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllKinds: Story = {
  render: () => (
    <>
      <MenuItem icon="edit">Rename</MenuItem>
      <MenuItem kind="shortcut" icon="copy" shortcut="⌘D">Duplicate</MenuItem>
      <MenuItem kind="check" icon="eye" checked>Show archived</MenuItem>
      <MenuItem kind="submenu" icon="folder">Move to</MenuItem>
      <MenuItem kind="danger" icon="delete">Delete</MenuItem>
      <MenuItem icon="share" disabled>Share</MenuItem>
    </>
  ),
};
