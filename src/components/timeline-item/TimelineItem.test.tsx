import { render, screen } from '@testing-library/react';
import { TimelineItem } from './TimelineItem';
import { axeViolations } from '../../test/axe';

describe('TimelineItem', () => {
  it('shows the event, time and note', () => {
    render(<ol><TimelineItem event="Omar left a comment" time="2h ago">Looks good to me.</TimelineItem></ol>);
    expect(screen.getByRole('listitem')).toHaveTextContent('Omar left a comment');
    expect(screen.getByText('2h ago')).toBeInTheDocument();
    expect(screen.getByText('Looks good to me.').tagName).toBe('P');
  });

  it('hides the rail line on the last item', () => {
    const { container } = render(<ol><TimelineItem event="a" /><TimelineItem event="b" last /></ol>);
    const items = container.querySelectorAll('li');
    expect(items[0].querySelector('.w-px')).not.toBeNull();
    expect(items[1].querySelector('.w-px')).toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <ol>
        <TimelineItem event="Created" time="Mon" />
        <TimelineItem marker="icon" icon="edit" event="Edited" time="Tue" />
        <TimelineItem marker="avatar" initials="OF" event="Approved" time="Wed" last />
      </ol>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
