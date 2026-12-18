import { render, screen } from '@testing-library/react';
import { Divider } from './Divider';
import { axeViolations } from '../../test/axe';

describe('Divider', () => {
  it('is a horizontal separator by default', () => {
    render(<Divider />);
    expect(screen.getByRole('separator').className).toContain('bg-border-default');
  });

  it('supports vertical and subtle', () => {
    render(<Divider orientation="vertical" look="subtle" />);
    const sep = screen.getByRole('separator');
    expect(sep).toHaveAttribute('aria-orientation', 'vertical');
    expect(sep.className).toContain('bg-border-subtle');
  });

  it('shows a label between two lines', () => {
    render(<Divider label="or" />);
    expect(screen.getByRole('separator')).toHaveTextContent('or');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Divider /><Divider label="or" /><div className="flex h-24"><Divider orientation="vertical" /></div></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
