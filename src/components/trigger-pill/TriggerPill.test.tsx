import { render, screen } from '@testing-library/react';
import { TriggerPill } from './TriggerPill';
import { axeViolations } from '../../test/axe';

describe('TriggerPill', () => {
  it('reads as a sentence with the right lead', () => {
    const { rerender } = render(<TriggerPill>Deal stage changes</TriggerPill>);
    expect(screen.getByText('Deal stage changes').parentElement).toHaveTextContent('WhenDeal stage changes');
    rerender(<TriggerPill kind="schedule">Monday at 9 AM</TriggerPill>);
    expect(screen.getByText('Monday at 9 AM').parentElement).toHaveTextContent('EveryMonday at 9 AM');
  });

  it('has no axe violations', async () => {
    const { container } = render(<TriggerPill>Deal stage changes</TriggerPill>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
