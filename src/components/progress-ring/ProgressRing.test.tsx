import { render, screen } from '@testing-library/react';
import { ProgressRing } from './ProgressRing';
import { axeViolations } from '../../test/axe';

describe('ProgressRing', () => {
  it('reports its value and shows it at size 40', () => {
    render(<ProgressRing label="Profile" value={65} size={40} />);
    expect(screen.getByRole('progressbar', { name: 'Profile' })).toHaveAttribute('aria-valuenow', '65');
    expect(screen.getByText('65')).toBeInTheDocument();
  });

  it('turns to success at 100', () => {
    const { container } = render(<ProgressRing label="Profile" value={100} />);
    expect(container.firstChild).toHaveAttribute('data-complete', 'true');
    expect(container.querySelector('.stroke-status-success-solid')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><ProgressRing label="a" value={20} size={16} /><ProgressRing label="b" value={60} size={40} /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
