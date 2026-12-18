import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, type ButtonSize, type ButtonVariant } from './Button';
import { axeViolations } from '../../test/axe';

const variants: ButtonVariant[] = ['primary', 'secondary', 'soft', 'ghost', 'danger', 'danger-outline', 'inverse'];
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

describe('Button', () => {
  it('renders a type=button by default', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button');
  });

  it.each(variants)('maps variant %s to tokens', (variant) => {
    render(<Button variant={variant}>Go</Button>);
    const b = screen.getByRole('button');
    expect(b).toHaveAttribute('data-variant', variant);
    expect(b.className).toMatch(/bg-(button|surface|transparent|status)|border/);
  });

  it.each(sizes)('maps size %s to density tokens', (size) => {
    render(<Button size={size}>Go</Button>);
    expect(screen.getByRole('button').className).toContain(`h-control-${size}`);
  });

  it('renders icons as decorative', () => {
    const { container } = render(<Button leftIcon="plus" rightIcon="chevron-down">New</Button>);
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'New' })).toBeInTheDocument();
  });

  it('calls onClick and respects disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(<Button onClick={onClick} disabled>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders as its child with asChild', () => {
    render(<Button asChild><a href="/docs">Docs</a></Button>);
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('data-variant', 'primary');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{variants.map((v) => <Button key={v} variant={v} leftIcon="plus">{v}</Button>)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
