import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuDivider, MenuGroupLabel } from './Menu';
import { MenuItem } from '../menu-item/MenuItem';
import { Button } from '../button/Button';

const meta = {
  title: 'Components/Containers/Menu',
  component: Menu,
  args: { kind: 'actions', label: 'Lead actions', children: null },
  parameters: { docs: { description: { component: `**What it is:** a list of actions or choices opened from a button. Figma: Menu.

**Use for:** row and page actions behind a More button (actions), or picking one or more values from a short list (select).

**Never:** hold more than about ten items (use Command palette or Select); hide the only way to do a main task in it.

**Parts:** MenuItem rows, MenuDivider between groups, MenuGroupLabel above a group. Pass trigger to get open state, aria-expanded and focus handling.

**Checks:** role menu with a label. Arrow keys, Home and End move between enabled items; Escape and an outside click close it and focus returns to the trigger. Put danger items last, after a divider.` } } },
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ minHeight: 220 }}>
      <Menu {...args} trigger={<Button variant="secondary" rightIcon="chevron-down">Actions</Button>}>
        <MenuItem icon="edit">Rename</MenuItem>
        <MenuItem kind="shortcut" icon="copy" shortcut="⌘D">Duplicate</MenuItem>
        <MenuItem kind="submenu" icon="folder">Move to</MenuItem>
        <MenuDivider />
        <MenuItem kind="danger" icon="delete">Delete</MenuItem>
      </Menu>
    </div>
  ),
};

export const Actions: Story = {
  render: () => (
    <Menu label="Lead actions">
      <MenuItem icon="edit">Rename</MenuItem>
      <MenuItem kind="shortcut" icon="copy" shortcut="⌘D">Duplicate</MenuItem>
      <MenuItem kind="submenu" icon="folder">Move to</MenuItem>
      <MenuDivider />
      <MenuItem kind="danger" icon="delete">Delete</MenuItem>
    </Menu>
  ),
};

export const Select: Story = {
  render: () => (
    <Menu kind="select" label="Stage">
      <MenuGroupLabel>Stage</MenuGroupLabel>
      <MenuItem kind="check" checked keepOpen>Open</MenuItem>
      <MenuItem kind="check" keepOpen>Negotiation</MenuItem>
      <MenuItem kind="check" keepOpen>Won</MenuItem>
    </Menu>
  ),
};
