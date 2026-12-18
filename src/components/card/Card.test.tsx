import { render, screen } from '@testing-library/react';
import { Card } from './Card';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('Card', () => {
  it('renders title, description, body and footer', () => {
    render(
      <Card title="Usage" description="This month" footer={<Button size="sm">View</Button>} footerMeta="Updated today">
        Body
      </Card>,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Usage' })).toBeInTheDocument();
    expect(screen.getByText('This month')).toBeInTheDocument();
    expect(screen.getByText('Body')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View' })).toBeInTheDocument();
    expect(screen.getByText('Updated today')).toBeInTheDocument();
  });

  it.each(['outline', 'elevated', 'tinted'] as const)('renders the %s look', (look) => {
    const { container } = render(<Card look={look} title="T">B</Card>);
    expect(container.firstChild).toHaveAttribute('data-look', look);
  });

  it('elevated adds the elevation token', () => {
    const { container } = render(<Card look="elevated" title="T" />);
    expect((container.firstChild as HTMLElement).className).toContain('shadow-elevation-sm');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Card title="Usage" description="d" footer={<Button>Go</Button>}>Body</Card>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
