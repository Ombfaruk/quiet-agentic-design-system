import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SegmentedControl } from './SegmentedControl';
import { axeViolations } from '../../test/axe';

const options = [{ value: 'list', label: 'List' }, { value: 'board', label: 'Board', icon: 'grid' as const }, { value: 'calendar', label: 'Calendar', count: 3 }];
function Demo() {
  const [v, setV] = useState('list');
  return <SegmentedControl label="View" options={options} value={v} onChange={setV} />;
}

describe('SegmentedControl', () => {
  it('selects by click', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('radio', { name: 'Board' }));
    expect(screen.getByRole('radio', { name: 'Board' })).toHaveAttribute('aria-checked', 'true');
  });

  it('moves with arrow keys and wraps', async () => {
    render(<Demo />);
    screen.getByRole('radio', { name: 'List' }).focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('radio', { name: /Calendar/ })).toHaveFocus();
    expect(screen.getByRole('radio', { name: /Calendar/ })).toHaveAttribute('aria-checked', 'true');
  });

  it('has one tab stop and no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    expect(await axeViolations(container)).toEqual([]);
  });
});
