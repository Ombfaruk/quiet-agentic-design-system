import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SuggestionRow } from './SuggestionRow';
import { axeViolations } from '../../test/axe';

describe('SuggestionRow', () => {
  it('sends its text on click', async () => {
    const onClick = vi.fn();
    render(<SuggestionRow onClick={onClick}>Draft a check-in email</SuggestionRow>);
    await userEvent.click(screen.getByRole('button', { name: 'Draft a check-in email' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<SuggestionRow>Draft a check-in email</SuggestionRow>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
