import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TabBar, type TabBarItem } from './TabBar';

const tabs: TabBarItem[] = [
  { value: 'activity', label: 'Activity', count: 24 },
  { value: 'notes', label: 'Notes' },
  { value: 'files', label: 'Files', count: 3 },
  { value: 'tasks', label: 'Tasks' },
];

const meta = {
  title: 'Components/Navigation/Tab bar',
  component: TabBar,
  args: { tabs, value: 'activity', onChange: () => {}, look: 'underline', label: 'Record sections' },
  parameters: {
    docs: { description: { component: `**What it is:** a row of tabs that switches between sections of one page. Figma: Tab bar.

**Use for:** record pages (underline, under the Page header) and small views inside a panel (pill).

**Never:** use it to move between separate pages in the app (use Nav item); use more than about seven tabs; use it for two choices of one setting (use Segmented control).

**Checks:** role tablist with a label. Arrow keys, Home and End move and select; disabled tabs are skipped. Pass idBase and render every panel with role="tabpanel" so tabs get aria-controls.` } },
  },
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live({ look }: { look: 'underline' | 'pill' }) {
  const [v, setV] = useState('activity');
  return (
    <div className="flex flex-col gap-16">
      <TabBar label={`Sections (${look})`} tabs={tabs} value={v} onChange={setV} look={look} idBase={`demo-${look}`} />
      {tabs.map((t) => (
        <div key={t.value} role="tabpanel" id={`demo-${look}-panel-${t.value}`} aria-labelledby={`demo-${look}-tab-${t.value}`} hidden={t.value !== v} className="type-body-13-regular text-text-secondary">
          {t.label} goes here.
        </div>
      ))}
    </div>
  );
}

export const Playground: Story = { render: () => <Live look="underline" /> };
export const Pill: Story = { render: () => <Live look="pill" /> };
