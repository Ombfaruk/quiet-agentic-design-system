import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Textarea } from './Textarea';
import { axeViolations } from '../../test/axe';

describe('Textarea', () => {
  it('counts characters', async () => {
    render(<Textarea aria-label="Note" maxLength={280} showCount />);
    expect(screen.getByText('0 / 280')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: 'Note' }), 'hello');
    expect(screen.getByText('5 / 280')).toBeInTheDocument();
  });

  it('marks error', () => {
    render(<Textarea aria-label="Note" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Textarea aria-label="Note" maxLength={280} showCount footer={<span>Tools</span>} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
