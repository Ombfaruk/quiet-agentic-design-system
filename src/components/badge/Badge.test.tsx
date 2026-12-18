import { render, screen } from '@testing-library/react';
import { Badge, badgeTones, type BadgeTone } from './Badge';
import { axeViolations } from '../../test/axe';

describe('Badge', () => {
  it('has 12 tones × 3 looks', () => {
    expect(Object.keys(badgeTones)).toHaveLength(12);
    for (const t of Object.values(badgeTones)) expect(Object.keys(t)).toEqual(['subtle', 'solid', 'outline']);
  });

  it('renders label, dot and icon', () => {
    const { container } = render(<Badge tone="success" dot icon="check">Paid</Badge>);
    expect(screen.getByText('Paid')).toBeInTheDocument();
    expect(container.firstChild).toHaveAttribute('data-tone', 'success');
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses the newPart height tokens', () => {
    const { container, rerender } = render(<Badge size="sm">A</Badge>);
    expect((container.firstChild as HTMLElement).className).toContain('h-badge-height-sm');
    rerender(<Badge size="md">A</Badge>);
    expect((container.firstChild as HTMLElement).className).toContain('h-badge-height-md');
  });

  it('has no axe violations', async () => {
    const tones = Object.keys(badgeTones) as BadgeTone[];
    const { container } = render(<div>{tones.map((t) => <Badge key={t} tone={t} look="solid">{t}</Badge>)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
