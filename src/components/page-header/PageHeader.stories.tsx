import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageHeader } from './PageHeader';
import { Breadcrumb } from '../breadcrumb/Breadcrumb';
import { Button } from '../button/Button';
import { IconButton } from '../icon-button/IconButton';
import { Badge } from '../badge/Badge';
import { TabBar } from '../tab-bar/TabBar';

const crumbs = <Breadcrumb items={[{ label: 'Leads', href: '#', icon: 'users' }, { label: 'Jane Doe' }]} menuLabel="Other leads" />;
const actions = (
  <>
    <Button variant="secondary" size="sm">Email</Button>
    <Button size="sm" leftIcon="plus">Add to deal</Button>
    <IconButton icon="more" label="More actions" size="sm" />
  </>
);

const meta = {
  title: 'Components/Navigation/Page header',
  component: PageHeader,
  args: { kind: 'record', title: 'Jane Doe', meta: 'Head of Ops at Brightline · Lead since March', breadcrumb: crumbs, actions },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `**What it is:** the top of a page: where you are, what this is, and what you can do. Figma: Page header.

**Use for:** record pages (person, deal, document) with breadcrumb, title, meta, actions and optional tabs; tool for a compact 48 bar over a board, table or editor.

**Never:** put more than one primary action in it; stack two page headers; put filters in it (they go in the toolbar under it).

**Checks:** it is a header (banner landmark when it is the page's top header). The title is an h1 by default; use titleAs when the page already has one. Actions keep their own names.` } },
  },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

function WithTabsDemo() {
  const [v, setV] = useState('activity');
  return (
    <PageHeader
      title="Jane Doe"
      meta="Head of Ops at Brightline · Lead since March"
      breadcrumb={crumbs}
      actions={actions}
      tabs={<TabBar label="Lead sections" value={v} onChange={setV} tabs={[{ value: 'activity', label: 'Activity', count: 24 }, { value: 'notes', label: 'Notes' }, { value: 'deals', label: 'Deals', count: 2 }, { value: 'files', label: 'Files' }]} />}
    />
  );
}

export const WithTabs: Story = { render: () => <WithTabsDemo /> };

export const Tool: Story = {
  args: {
    kind: 'tool',
    badge: <Badge size="sm">Lead</Badge>,
    actions: (
      <>
        <Button variant="secondary" size="xs">Share</Button>
        <IconButton icon="more" label="More actions" variant="ghost" size="xs" />
      </>
    ),
  },
};
