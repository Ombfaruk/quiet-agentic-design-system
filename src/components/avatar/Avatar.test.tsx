import { render, screen } from '@testing-library/react';
import { Avatar, avatarSizes, avatarTones, type AvatarTone } from './Avatar';
import { axeViolations } from '../../test/axe';

describe('Avatar', () => {
  it('has the 6 Figma tones and 4 sizes', () => {
    expect(Object.keys(avatarTones)).toHaveLength(6);
    expect(Object.keys(avatarSizes)).toEqual(['20', '24', '32', '40']);
  });

  it('shows up to two initials and reads the full name', () => {
    render(<Avatar initials="oaf" name="Omar Faruk" tone="info" />);
    const img = screen.getByRole('img', { name: 'Omar Faruk' });
    expect(img).toHaveTextContent('OA');
    expect(img).toHaveAttribute('data-tone', 'info');
  });

  it('uses the type style for each size', () => {
    const { container, rerender } = render(<Avatar initials="A" size={20} />);
    expect((container.firstChild as HTMLElement).className).toContain('type-micro-10-medium');
    rerender(<Avatar initials="A" size={40} />);
    expect((container.firstChild as HTMLElement).className).toContain('type-body-14-medium');
  });

  it('has no axe violations', async () => {
    const { container } = render(<div>{(Object.keys(avatarTones) as AvatarTone[]).map((t) => <Avatar key={t} initials="OA" tone={t} />)}</div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
