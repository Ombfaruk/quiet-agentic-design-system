import { fireEvent, render, screen } from '@testing-library/react';
import { Tag } from './Tag';
import { badgeTones, type BadgeTone } from '../badge/Badge';
import { axeViolations } from '../../test/axe';

describe('Tag', () => {
  it('shows the label and tone', () => {
    render(<Tag tone="violet">Design</Tag>);
    expect(screen.getByText('Design').parentElement).toHaveAttribute('data-tone', 'violet');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onRemove from its remove button', () => {
    const remove = vi.fn();
    render(<Tag onRemove={remove}>Design</Tag>);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Design' }));
    expect(remove).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>{(Object.keys(badgeTones) as BadgeTone[]).map((t) => <Tag key={t} tone={t} onRemove={() => {}}>{t}</Tag>)}</div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
