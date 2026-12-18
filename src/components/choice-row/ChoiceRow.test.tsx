import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from '../checkbox/Checkbox';
import { Switch } from '../switch/Switch';
import { ChoiceRow } from './ChoiceRow';
import { axeViolations } from '../../test/axe';

describe('ChoiceRow', () => {
  it('names and describes the control', () => {
    render(<ChoiceRow control={<Checkbox value="on" />} label="Email me" description="One message per deal" />);
    const cb = screen.getByRole('checkbox', { name: 'Email me' });
    expect(cb).toHaveAccessibleDescription('One message per deal');
  });

  it('clicking the label works the control', async () => {
    const change = vi.fn();
    render(<ChoiceRow control={<Switch checked={false} onChange={change} />} label="Notify" controlSide="right" />);
    await userEvent.click(screen.getByText('Notify'));
    expect(change).toHaveBeenCalledWith(true);
  });

  it('has no axe violations', async () => {
    const { container } = render(<ChoiceRow control={<Checkbox value="off" />} label="A" description="B" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
