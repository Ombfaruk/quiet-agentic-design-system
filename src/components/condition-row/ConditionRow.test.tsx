import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConditionRow } from './ConditionRow';
import { axeViolations } from '../../test/axe';

describe('ConditionRow', () => {
  it('reads as a sentence and edits each part', async () => {
    const onEdit = vi.fn();
    render(<ConditionRow field="Deal amount" operator="is more than" value="$50,000" onEdit={onEdit} />);
    expect(screen.getByRole('group')).toHaveTextContent('IFDeal amountis more than$50,000');
    await userEvent.click(screen.getByRole('button', { name: 'is more than' }));
    await userEvent.click(screen.getByRole('button', { name: '$50,000' }));
    expect(onEdit).toHaveBeenNthCalledWith(1, 'operator');
    expect(onEdit).toHaveBeenNthCalledWith(2, 'value');
  });

  it('shows the error and links it to the row', () => {
    render(<ConditionRow lead="AND" field="Close date" operator="is before" value="Yesterday" error="Pick a date in the future" />);
    const group = screen.getByRole('group');
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('Pick a date in the future');
  });

  it('removes the row', async () => {
    const onRemove = vi.fn();
    render(<ConditionRow field="Stage" operator="is" value="Won" onRemove={onRemove} />);
    await userEvent.click(screen.getByRole('button', { name: 'Remove condition' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<ConditionRow field="Stage" operator="is" value="Won" onEdit={() => {}} onRemove={() => {}} error="Pick a stage" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
