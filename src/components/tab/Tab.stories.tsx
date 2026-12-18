import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tab } from './Tab';

const meta = {
  title: 'Components/Navigation/Tab',
  component: Tab,
  args: { label: 'Activity', count: 24, look: 'underline', selected: true },
  decorators: [(S) => <div role="tablist" aria-label="Example" className="flex gap-20"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** one tab. It lives inside Tab bar, which handles keyboard moves and selection. Figma: Tab.

**Use for:** building a Tab bar. underline for page sections; pill for small filters inside a panel.

**Never:** use a Tab on its own outside a tablist; use tabs to run actions; mix underline and pill in one bar.

**Checks:** role tab with aria-selected. Only the selected tab is in the Tab order (tabIndex 0). Prefer Tab bar unless you manage roving focus yourself.` } },
  },
} satisfies Meta<typeof Tab>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Looks: Story = {
  render: () => (
    <div className="flex flex-col gap-24">
      <div className="flex gap-20">
        <Tab label="Activity" count={24} selected />
        <Tab label="Notes" />
        <Tab label="Files" icon="file" />
      </div>
      <div className="flex gap-4">
        <Tab look="pill" label="All" count={24} selected />
        <Tab look="pill" label="Open" />
        <Tab look="pill" label="Closed" />
      </div>
    </div>
  ),
};
