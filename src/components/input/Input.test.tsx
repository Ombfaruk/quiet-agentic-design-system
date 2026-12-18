import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { axeViolations } from '../../test/axe';

describe('Input', () => {
  it('types and forwards props to the input', async () => {
    render(<Input aria-label="Email" placeholder="you@example.com" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    await userEvent.type(input, 'omar');
    expect(input).toHaveValue('omar');
  });

  it('marks the error state', () => {
    const { container } = render(<Input aria-label="Email" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(container.firstChild).toHaveAttribute('data-invalid', 'true');
  });

  it('marks the disabled state', () => {
    const { container } = render(<Input aria-label="Email" disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(container.firstChild).toHaveAttribute('data-disabled', 'true');
  });

  it('renders leading icon and trailing slot', () => {
    const { container } = render(<Input aria-label="Search" leadingIcon="search" trailing="⌘K" />);
    expect(container.querySelector('svg[data-icon="search"]')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('⌘K')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<label>Name<Input /></label>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
