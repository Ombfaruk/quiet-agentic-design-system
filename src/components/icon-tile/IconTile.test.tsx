import { render, screen } from '@testing-library/react';
import { IconTile, iconTileTones, type IconTileTone } from './IconTile';
import { axeViolations } from '../../test/axe';

describe('IconTile', () => {
  it('has the 12 Figma tones', () => {
    expect(Object.keys(iconTileTones)).toHaveLength(12);
  });

  it('is decorative without a label and an image with one', () => {
    const { container, rerender } = render(<IconTile icon="mail" />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    rerender(<IconTile icon="mail" label="Email" tone="info" />);
    expect(screen.getByRole('img', { name: 'Email' })).toHaveAttribute('data-tone', 'info');
  });

  it('sizes the icon from the tile size', () => {
    const { container } = render(<IconTile size={40} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '20');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{(Object.keys(iconTileTones) as IconTileTone[]).map((t) => <IconTile key={t} tone={t} label={t} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
