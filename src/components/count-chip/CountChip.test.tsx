import { render, screen } from '@testing-library/react';
import { CountChip, countChipSizes, countChipTones, type CountChipTone } from './CountChip';
import { axeViolations } from '../../test/axe';

describe('CountChip', () => {
  it('has the 4 Figma tones and 2 sizes', () => {
    expect(Object.keys(countChipTones)).toEqual(['neutral', 'brand', 'critical', 'inverse']);
    expect(Object.keys(countChipSizes)).toEqual(['sm', 'md']);
  });

  it('caps the number at max', () => {
    const { rerender } = render(<CountChip count={12} />);
    expect(screen.getByText('12')).toBeInTheDocument();
    rerender(<CountChip count={240} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>{(Object.keys(countChipTones) as CountChipTone[]).map((t) => <CountChip key={t} tone={t} count={3} />)}</div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
