import { render, screen } from '@testing-library/react';
import { LogoMark } from './LogoMark';
import { axeViolations } from '../../test/axe';

describe('LogoMark', () => {
  it('renders the mark slot and a name', () => {
    render(<LogoMark label="Quiet">Q</LogoMark>);
    expect(screen.getByRole('img', { name: 'Quiet' })).toHaveTextContent('Q');
  });

  it('applies size and style', () => {
    const { container } = render(<LogoMark size={32} look="outline" />);
    const el = container.firstChild as HTMLElement;
    expect(el.className).toContain('rounded-8');
    expect(el.className).toContain('border-border-default');
    expect(el).toHaveAttribute('data-look', 'outline');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><LogoMark label="Quiet" /><LogoMark label="Quiet" look="outline" size={32} /></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
