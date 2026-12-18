import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavGroupLabel } from './NavGroupLabel';
import { NavItem } from '../nav-item/NavItem';

const meta = {
  title: 'Components/Navigation/Nav group label',
  component: NavGroupLabel,
  args: { label: 'Projects', actionLabel: 'New project', inverse: false },
  decorators: [(S) => <div className="w-nav-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** a small heading over a group of nav items, with an optional plus button. Figma: Nav group label.

**Use for:** splitting a long sidebar into named groups (Favourites, Projects, Teams).

**Never:** use it as a page title; put more than one action on it; use it for one item alone.

**Checks:** give the label an id and point the group's list at it with aria-labelledby. The plus button needs actionLabel ("New project"), not just "Add".` } },
  },
} satisfies Meta<typeof NavGroupLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithItems: Story = {
  render: () => (
    <nav aria-label="Projects">
      <NavGroupLabel id="projects-label" label="Projects" actionLabel="New project" />
      <div role="list" aria-labelledby="projects-label" className="flex flex-col gap-2">
        <div role="listitem"><NavItem href="#" icon="folder" label="Website redesign" /></div>
        <div role="listitem"><NavItem href="#" icon="folder" label="Q1 launch" selected /></div>
      </div>
    </nav>
  ),
};

export const Inverse: Story = { args: { inverse: true } };
