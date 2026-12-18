import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Connector } from './Connector';
import { axeViolations } from '../../test/axe';

describe('Connector', () => {
  it('plain has nothing to press', () => {
    render(<Connector />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('add inserts a step', async () => {
    const onAdd = vi.fn();
    render(<Connector kind="add" onAdd={onAdd} addLabel="Add a step after Trigger" />);
    await userEvent.click(screen.getByRole('button', { name: 'Add a step after Trigger' }));
    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('branch shows both labels', () => {
    render(<Connector kind="branch" branches={['Over $50k', 'Under']} />);
    expect(screen.getByText('Over $50k')).toBeInTheDocument();
    expect(screen.getByText('Under')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Connector kind="add" /><Connector kind="branch" /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
