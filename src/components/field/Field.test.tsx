import { render, screen } from '@testing-library/react';
import { Input } from '../input/Input';
import { Field } from './Field';
import { axeViolations } from '../../test/axe';

describe('Field', () => {
  it('labels and describes the control', () => {
    render(<Field label="Work email" hint="We never share it"><Input /></Field>);
    expect(screen.getByRole('textbox', { name: 'Work email' })).toHaveAccessibleDescription('We never share it');
  });

  it('passes the error to the control', () => {
    render(<Field label="Email" hint="That address bounced" error meta="Required"><Input /></Field>);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Field label="A" hint="B"><Input /></Field><Field label="C" layout="inline" error hint="D"><Input /></Field></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
