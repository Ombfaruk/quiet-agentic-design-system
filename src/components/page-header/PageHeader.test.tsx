import { render, screen } from '@testing-library/react';
import { PageHeader } from './PageHeader';
import { Breadcrumb } from '../breadcrumb/Breadcrumb';
import { Button } from '../button/Button';
import { Badge } from '../badge/Badge';
import { TabBar } from '../tab-bar/TabBar';
import { axeViolations } from '../../test/axe';

describe('PageHeader', () => {
  it('record shows breadcrumb, title, meta, actions and tabs', () => {
    render(
      <PageHeader
        title="Jane Doe"
        meta="Head of Ops at Brightline"
        breadcrumb={<Breadcrumb items={[{ label: 'Leads', href: '/leads' }, { label: 'Jane Doe' }]} />}
        actions={<Button size="sm">Email</Button>}
        tabs={<TabBar label="Sections" value="a" onChange={() => {}} tabs={[{ value: 'a', label: 'Activity' }]} />}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Jane Doe' })).toBeInTheDocument();
    expect(screen.getByText('Head of Ops at Brightline')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByRole('banner')).toHaveAttribute('data-kind', 'record');
  });

  it('tool is a compact bar with a badge', () => {
    render(<PageHeader kind="tool" title="Jane Doe" badge={<Badge size="sm">Lead</Badge>} titleAs="h2" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Jane Doe' })).toBeInTheDocument();
    expect(screen.getByText('Lead')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<PageHeader title="Jane Doe" meta="Head of Ops" actions={<Button size="sm">Email</Button>} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
