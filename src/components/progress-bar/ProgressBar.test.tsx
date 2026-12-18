import { render, screen } from '@testing-library/react';
import { ProgressBar, progressTones, type ProgressTone } from './ProgressBar';
import { axeViolations } from '../../test/axe';

describe('ProgressBar', () => {
  it('reports its value', () => {
    render(<ProgressBar label="Upload" value={42.4} />);
    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuenow', '42');
    expect((bar.firstChild as HTMLElement).style.width).toBe('42.4%');
  });

  it('clamps out-of-range values', () => {
    render(<ProgressBar label="Upload" value={140} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>{(Object.keys(progressTones) as ProgressTone[]).map((t) => <ProgressBar key={t} tone={t} value={60} label={t} />)}</div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe('ProgressBar fill', () => {
  it('stretches to its parent when fill is set', () => {
    render(<ProgressBar label="Steps" value={50} fill />);
    expect(screen.getByRole('progressbar')).toHaveClass('w-full');
    expect(screen.getByRole('progressbar')).not.toHaveClass('w-progress-width');
  });
});
