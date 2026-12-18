import { render, screen } from '@testing-library/react';
import { PriorityIcon, priorityLevels } from './PriorityIcon';
import { axeViolations } from '../../test/axe';

describe('PriorityIcon', () => {
  it('names each level', () => {
    render(<div>{priorityLevels.map((l) => <PriorityIcon key={l} level={l} />)}</div>);
    for (const name of ['No priority', 'Low priority', 'Medium priority', 'High priority', 'Urgent priority']) {
      expect(screen.getByRole('img', { name })).toBeInTheDocument();
    }
  });

  it('fills one bar per level', () => {
    const { container } = render(<PriorityIcon level="medium" />);
    expect(container.querySelectorAll('.fill-icon-secondary')).toHaveLength(2);
    expect(container.querySelectorAll('.fill-surface-muted-strong')).toHaveLength(1);
  });

  it('is hidden when the label is empty', () => {
    const { container } = render(<PriorityIcon level="high" label="" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{priorityLevels.map((l) => <PriorityIcon key={l} level={l} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
