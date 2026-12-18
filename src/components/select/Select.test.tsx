import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';
import { axeViolations } from '../../test/axe';

describe('Select', () => {
  it('changes value', async () => {
    render(<Select aria-label="Status"><option>Active</option><option>Paused</option></Select>);
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'Paused');
    expect(screen.getByRole('combobox')).toHaveValue('Paused');
  });

  it('marks error and disabled', () => {
    const { container } = render(<Select aria-label="S" invalid disabled><option>A</option></Select>);
    expect(container.firstChild).toHaveAttribute('data-invalid');
    expect(screen.getByRole('combobox')).toBeDisabled();
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Select aria-label="Status"><option>Active</option></Select>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
