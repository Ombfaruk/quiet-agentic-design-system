import { render, screen } from '@testing-library/react';
import { StatTile, type StatTileLook } from './StatTile';
import { axeViolations } from '../../test/axe';

describe('StatTile', () => {
  it('shows label, value and meta', () => {
    render(<StatTile label="Revenue" icon="dollar" value="$48,200" meta="+12% vs last month" />);
    expect(screen.getByText('Revenue')).toBeInTheDocument();
    expect(screen.getByText('$48,200').className).toContain('type-metric-20');
    expect(screen.getByText('+12% vs last month')).toBeInTheDocument();
  });

  it('uses the larger value and body slot in bento look', () => {
    render(<StatTile look="bento" label="Signups" value="1,204"><div>chart</div></StatTile>);
    expect(screen.getByText('1,204').className).toContain('type-metric-28');
    expect(screen.getByText('chart')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>{(['tinted', 'outline', 'bento'] as StatTileLook[]).map((l) => <StatTile key={l} look={l} label={l} value="12" />)}</div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
