import { render, screen } from '@testing-library/react';
import { Keycap } from './Keycap';
import { axeViolations } from '../../test/axe';

describe('Keycap', () => {
  it('renders a kbd element', () => {
    render(<Keycap>⌘</Keycap>);
    expect(screen.getByText('⌘').tagName).toBe('KBD');
  });

  it('applies size and tone', () => {
    render(<Keycap size="md" tone="inverse">K</Keycap>);
    const key = screen.getByText('K');
    expect(key.className).toContain('h-20');
    expect(key.className).toContain('bg-surface-inverse-muted');
    expect(key).toHaveAttribute('data-tone', 'inverse');
  });

  it('has no axe violations', async () => {
    const { container } = render(<p>Press <Keycap>⌘</Keycap> <Keycap>K</Keycap> to search</p>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
