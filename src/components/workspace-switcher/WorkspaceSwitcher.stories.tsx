import type { Meta, StoryObj } from '@storybook/react-vite';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import { Menu, MenuDivider } from '../menu/Menu';
import { MenuItem } from '../menu-item/MenuItem';

const meta = {
  title: 'Components/Navigation/Workspace switcher',
  component: WorkspaceSwitcher,
  args: { name: 'Acme Studio', plan: 'Pro plan', size: 'md', inverse: false },
  decorators: [(S) => <div className="w-nav-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** the button at the top of the sidebar that shows the current workspace and opens the workspace menu. Figma: Workspace switcher.

**Use for:** apps where one person belongs to more than one workspace or team. compact fits a collapsed or dense sidebar.

**Never:** use it for the user's own account menu (use Avatar with a Menu); show it when there is only one workspace and nothing else in the menu.

**Checks:** it is a button with aria-haspopup="menu" and is named by the workspace. Pass it to Menu as the trigger so Escape and outside clicks close the menu.` } },
  },
} satisfies Meta<typeof WorkspaceSwitcher>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <WorkspaceSwitcher name="Acme Studio" plan="Pro plan" />
      <WorkspaceSwitcher name="Acme Studio" size="compact" />
      <div className="rounded-10 bg-surface-inverse p-4"><WorkspaceSwitcher name="Acme Studio" plan="Pro plan" inverse /></div>
    </div>
  ),
};

export const WithMenu: Story = {
  render: () => (
    <div style={{ minHeight: 220 }}>
      <Menu label="Workspaces" trigger={<WorkspaceSwitcher name="Acme Studio" plan="Pro plan" />}>
        <MenuItem kind="check" checked>Acme Studio</MenuItem>
        <MenuItem kind="check">Brightline</MenuItem>
        <MenuDivider />
        <MenuItem>Create workspace</MenuItem>
      </Menu>
    </div>
  ),
};
