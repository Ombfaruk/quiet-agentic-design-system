import { render, screen } from '@testing-library/react';
import { Combinator } from './Combinator';
import { axeViolations } from '../../test/axe';

describe('Combinator', () => {
  it.each(['AND', 'OR', 'THEN', 'IF'] as const)('shows %s with its tone', (op) => {
    render(<Combinator op={op} />);
    expect(screen.getByText(op)).toHaveAttribute('data-op', op);
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><Combinator op="IF" /><Combinator op="OR" /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
