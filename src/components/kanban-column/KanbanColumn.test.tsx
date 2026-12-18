import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from '../kanban-card/KanbanCard';
import { axeViolations } from '../../test/axe';

describe('KanbanColumn', () => {
  it('is a named region that counts its cards', () => {
    render(
      <KanbanColumn name="In progress" tone="info">
        <KanbanCard title="One" />
        <KanbanCard title="Two" />
      </KanbanColumn>,
    );
    const col = screen.getByRole('region', { name: 'In progress' });
    expect(col).toHaveTextContent('2');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(col).toHaveAttribute('data-tone', 'info');
  });

  it('runs add and more', async () => {
    const onAdd = vi.fn();
    const onMore = vi.fn();
    render(<KanbanColumn name="Done" onAdd={onAdd} onMore={onMore} />);
    await userEvent.click(screen.getByRole('button', { name: 'Add card to Done' }));
    await userEvent.click(screen.getByRole('button', { name: 'More actions for Done' }));
    expect(onAdd).toHaveBeenCalledOnce();
    expect(onMore).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <KanbanColumn name="To do" onAdd={() => {}}>
        <KanbanCard title="One" />
      </KanbanColumn>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
