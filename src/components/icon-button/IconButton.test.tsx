import { render, screen } from '@testing-library/react';
import { IconButton } from './IconButton';
import { axeViolations } from '../../test/axe';

describe('IconButton', () => {
  it('uses the label as its accessible name and tooltip', () => {
    render(<IconButton icon="settings" label="Settings" />);
    const b = screen.getByRole('button', { name: 'Settings' });
    expect(b).toHaveAttribute('title', 'Settings');
    expect(b).toHaveAttribute('data-variant', 'ghost');
    expect(b.className).toContain('size-control-md');
  });

  it('keeps an explicit title', () => {
    render(<IconButton icon="settings" label="Settings" title="Open settings" />);
    expect(screen.getByRole('button')).toHaveAttribute('title', 'Open settings');
  });

  it('has no axe violations', async () => {
    const { container } = render(<IconButton icon="close" label="Close" variant="secondary" size="sm" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
