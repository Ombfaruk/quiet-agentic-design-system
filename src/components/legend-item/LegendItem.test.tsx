import { render, screen } from '@testing-library/react';
import { LegendItem, legendColors } from './LegendItem';
import { axeViolations } from '../../test/axe';

describe('LegendItem', () => {
  it('has the 8 data colors', () => {
    expect(Object.keys(legendColors)).toHaveLength(8);
  });

  it('shows the label, value and series color', () => {
    const { container } = render(<LegendItem series={3} shape="line" label="Refunds" value="$1,200" />);
    expect(screen.getByText('Refunds')).toBeInTheDocument();
    expect(screen.getByText('$1,200')).toBeInTheDocument();
    expect(container.querySelector('.bg-data-3.w-12')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><LegendItem label="Revenue" /><LegendItem series={2} shape="dot" label="Costs" value="40%" /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
