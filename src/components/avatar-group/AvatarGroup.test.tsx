import { render, screen } from '@testing-library/react';
import { AvatarGroup } from './AvatarGroup';
import { axeViolations } from '../../test/axe';

const people = [
  { initials: 'OA', name: 'Omar Faruk', tone: 'info' as const },
  { initials: 'EC', name: 'Eva Chou', tone: 'violet' as const },
  { initials: 'ZW', name: 'Zeyu Wang', tone: 'teal' as const },
  { initials: 'NA', name: 'Nahed', tone: 'lime' as const },
  { initials: 'SA', name: 'Sufian Abu', tone: 'magenta' as const },
];

describe('AvatarGroup', () => {
  it('shows max avatars and a +N count for the rest', () => {
    render(<AvatarGroup people={people} max={3} label="Assignees" />);
    expect(screen.getByRole('group', { name: 'Assignees' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Omar Faruk' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'Nahed' })).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: '2 more' })).toHaveTextContent('+2');
  });

  it('has no count when everyone fits', () => {
    render(<AvatarGroup people={people.slice(0, 2)} />);
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
  });

  it('marks avatars as grouped and uses the overlap token', () => {
    const { container } = render(<AvatarGroup people={people} size={32} />);
    expect((container.firstChild as HTMLElement).className).toContain('-space-x-avatar-group-overlap-32');
    expect(container.querySelector('[data-grouped]')).not.toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(<AvatarGroup people={people} label="Team" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
