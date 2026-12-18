import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConditionBlock } from './ConditionBlock';
import { ConditionRow } from '../condition-row/ConditionRow';
import { axeViolations } from '../../test/axe';

describe('ConditionBlock', () => {
  it('names the group from its op', () => {
    const { rerender } = render(<ConditionBlock><ConditionRow field="A" operator="is" value="1" /></ConditionBlock>);
    expect(screen.getByRole('group', { name: 'All of these are true' })).toBeInTheDocument();
    rerender(<ConditionBlock op="OR"><ConditionRow field="A" operator="is" value="1" /></ConditionBlock>);
    expect(screen.getByRole('group', { name: 'Any of these is true' })).toBeInTheDocument();
  });

  it('adds a condition', async () => {
    const onAdd = vi.fn();
    render(<ConditionBlock onAdd={onAdd} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add condition' }));
    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <ConditionBlock onAdd={() => {}} onMore={() => {}}>
        <ConditionRow field="Deal amount" operator="is more than" value="$50,000" />
        <ConditionRow lead="AND" field="Stage" operator="is" value="Won" />
      </ConditionBlock>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
