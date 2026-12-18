import { render } from '@testing-library/react';
import { Icon, iconNames, iconPaths, PlusIcon } from '.';

describe('Icon', () => {
  it('has all 78 Figma icons, each with a path', () => {
    expect(iconNames).toHaveLength(78);
    for (const n of iconNames) expect(iconPaths[n]).toMatch(/^M/);
  });

  it('is decorative by default', () => {
    const { container } = render(<Icon name="plus" />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('stroke-width', '1.25');
  });

  it('gets an accessible name when labelled', () => {
    const { getByRole } = render(<Icon name="search" label="Search" size={16} />);
    expect(getByRole('img', { name: 'Search' })).toHaveAttribute('width', '16');
  });

  it('has named components', () => {
    const { container } = render(<PlusIcon size={24} />);
    expect(container.querySelector('svg')).toHaveAttribute('data-icon', 'plus');
    expect(PlusIcon.displayName).toBe('PlusIcon');
  });
});
