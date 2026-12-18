import { render, screen } from '@testing-library/react';
import { Metric } from './Metric';
import { axeViolations } from '../../test/axe';

describe('Metric', () => {
  it('shows label, value, change and meta', () => {
    render(<Metric label="Revenue" value="$48,200" delta="up" deltaValue="+12%" meta="vs last month" />);
    expect(screen.getByText('$48,200')).toBeInTheDocument();
    expect(screen.getByText('+12%').parentElement ?? screen.getByText('+12%')).toHaveTextContent('Up+12%');
    expect(screen.getByText('vs last month')).toBeInTheDocument();
  });

  it('turns the arrow for a drop and uses the value style per size', () => {
    const { container } = render(<Metric label="Churn" value="3.1%" delta="down" deltaValue="-0.4%" size="lg" />);
    expect(container.querySelector('[data-delta="down"]')).toHaveTextContent('Down');
    expect(container.querySelector('.rotate-90')).not.toBeNull();
    expect(screen.getByText('3.1%').className).toContain('type-metric-32');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Metric label="Revenue" value="$48,200" delta="up" deltaValue="+12%" meta="vs last month" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
