import { render, screen } from '@testing-library/react';
import { PropertyRow } from './PropertyRow';
import { axeViolations } from '../../test/axe';

describe('PropertyRow', () => {
  it('names the value by its label', () => {
    render(<PropertyRow label="Owner" icon="user">Omar Faruk</PropertyRow>);
    expect(screen.getByRole('group', { name: 'Owner' })).toHaveTextContent('Omar Faruk');
  });

  it('puts the label in a fixed column when inline', () => {
    const { container, rerender } = render(<PropertyRow label="Owner">Omar</PropertyRow>);
    expect(container.querySelector('.w-property-row-label-width')).not.toBeNull();
    rerender(<PropertyRow label="Owner" layout="stacked">Omar</PropertyRow>);
    expect(container.querySelector('.w-property-row-label-width')).toBeNull();
  });

  it('has no axe violations', async () => {
    const { container } = render(<div><PropertyRow label="Owner">Omar</PropertyRow><PropertyRow label="Due" layout="stacked">Friday</PropertyRow></div>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
