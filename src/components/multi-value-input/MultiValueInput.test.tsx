import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MultiValueInput, type MultiValueToken } from './MultiValueInput';
import { axeViolations } from '../../test/axe';

function Demo({ start = [] as MultiValueToken[] }) {
  const [v, setV] = useState(start);
  return <MultiValueInput aria-label="Tags" values={v} onChange={setV} placeholder="Add tags" />;
}

describe('MultiValueInput', () => {
  it('adds on Enter and comma, no duplicates', async () => {
    render(<Demo />);
    const box = screen.getByRole('textbox', { name: 'Tags' });
    await userEvent.type(box, 'renewal{Enter}q4,renewal{Enter}');
    expect(screen.getByRole('button', { name: 'Remove renewal' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Remove/ })).toHaveLength(2);
  });

  it('removes with the button and with Backspace', async () => {
    render(<Demo start={[{ value: 'a', label: 'a' }, { value: 'b', label: 'b' }]} />);
    await userEvent.click(screen.getByRole('button', { name: 'Remove a' }));
    await userEvent.type(screen.getByRole('textbox'), '{Backspace}');
    expect(screen.queryAllByRole('button', { name: /Remove/ })).toHaveLength(0);
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo start={[{ value: 'm', label: 'Maya Chen', initials: 'MC' }]} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
