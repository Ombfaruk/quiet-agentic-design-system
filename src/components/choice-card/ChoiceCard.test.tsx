import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChoiceCard } from './ChoiceCard';
import { axeViolations } from '../../test/axe';

describe('ChoiceCard', () => {
  it('is a radio named by its title', async () => {
    render(
      <fieldset><legend>Workspace</legend>
        <ChoiceCard name="w" value="solo" title="Just me" />
        <ChoiceCard name="w" value="team" title="Team workspace" description="Shared inbox" layout="horizontal" />
      </fieldset>,
    );
    await userEvent.click(screen.getByText('Team workspace'));
    expect(screen.getByRole('radio', { name: /Team workspace/ })).toBeChecked();
  });

  it('has no axe violations', async () => {
    const { container } = render(<fieldset><legend>W</legend><ChoiceCard name="w" title="A" description="B" defaultChecked /></fieldset>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
