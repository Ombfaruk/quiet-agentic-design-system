import { render, screen } from '@testing-library/react';
import { SourceChip } from './SourceChip';
import { axeViolations } from '../../test/axe';

describe('SourceChip', () => {
  it('is a named link to the source', () => {
    render(<SourceChip index={1} domain="gartner.com" href="https://gartner.com" />);
    expect(screen.getByRole('link', { name: /^Source\s*1\s*:\s*gartner.com$/ })).toHaveAttribute('href', 'https://gartner.com');
  });

  it('has no axe violations', async () => {
    const { container } = render(<SourceChip index={2} domain="crm" href="#" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
