import { render, screen } from '@testing-library/react';
import { Step, stepStates } from './Step';
import { axeViolations } from '../../test/axe';

describe('Step', () => {
  it('shows the default meta for each state', () => {
    render(<div>{stepStates.map((s) => <Step key={s} state={s} label={s} />)}</div>);
    for (const m of ['Done', 'In progress', 'Next up', 'Needs attention']) expect(screen.getByText(m)).toBeInTheDocument();
  });

  it('marks the current step and hides meta on request', () => {
    const { container } = render(<Step state="current" label="Billing" index={2} meta={false} />);
    expect(container.firstChild).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByText('In progress')).not.toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{stepStates.map((s, i) => <Step key={s} state={s} label={s} index={i + 1} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
