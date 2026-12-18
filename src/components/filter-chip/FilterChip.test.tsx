import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterChip } from './FilterChip';
import { axeViolations } from '../../test/axe';

describe('FilterChip', () => {
  it('is empty without a value', () => {
    const { container } = render(<FilterChip field="Status" />);
    expect(container.firstChild).toHaveAttribute('data-state', 'empty');
    expect(screen.queryByRole('button', { name: 'Clear filter' })).not.toBeInTheDocument();
  });

  it('shows the value and clears it', async () => {
    const clear = vi.fn();
    render(<FilterChip field="Status" value="Open" onClear={clear} />);
    expect(screen.getByRole('button', { name: /Status/ })).toHaveTextContent('Open');
    await userEvent.click(screen.getByRole('button', { name: 'Clear filter' }));
    expect(clear).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><FilterChip field="Status" /><FilterChip field="Owner" value="Maya" onClear={() => {}} /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
