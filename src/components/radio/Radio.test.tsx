import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Radio } from './Radio';
import { axeViolations } from '../../test/axe';

describe('Radio', () => {
  it('picks one in a group', async () => {
    render(<fieldset><legend>Plan</legend><label><Radio name="p" value="a" /> A</label><label><Radio name="p" value="b" /> B</label></fieldset>);
    await userEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(screen.getByRole('radio', { name: 'B' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'A' })).not.toBeChecked();
  });

  it('has no axe violations', async () => {
    const { container } = render(<fieldset><legend>Plan</legend><label><Radio name="p" defaultChecked /> A</label><label><Radio name="p" disabled /> B</label></fieldset>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
