import { render, screen } from '@testing-library/react';
import { Stepper, type StepperLayout } from './Stepper';
import { axeViolations } from '../../test/axe';

const steps = [{ label: 'Account' }, { label: 'Billing' }, { label: 'Team' }, { label: 'Bank' }];

describe('Stepper', () => {
  it('works out each step state from current', () => {
    const { container } = render(<Stepper steps={steps} current={2} layout="bar" />);
    const states = [...container.querySelectorAll('li')].map((li) => li.getAttribute('data-state'));
    expect(states).toEqual(['done', 'done', 'current', 'upcoming']);
    expect(screen.getByText(/3\. Team/).closest('li')).toHaveAttribute('aria-current', 'step');
  });

  it('lets a step override its state', () => {
    render(<Stepper steps={[...steps.slice(0, 3), { label: 'Bank', state: 'error' }]} current={1} />);
    expect(screen.getByText('Needs attention')).toBeInTheDocument();
  });

  it('names done steps in the chevron layout', () => {
    render(<Stepper steps={steps} current={1} layout="chevron" />);
    expect(screen.getByRole('img', { name: 'Done' })).toBeInTheDocument();
  });

  it('has no axe violations in any layout', async () => {
    for (const layout of ['nodes', 'bar', 'chevron'] as StepperLayout[]) {
      const { container, unmount } = render(<Stepper aria-label="Setup" steps={steps} current={1} layout={layout} />);
      expect(await axeViolations(container)).toEqual([]);
      unmount();
    }
  });
});
