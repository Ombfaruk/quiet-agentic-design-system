import { render, screen } from '@testing-library/react';
import { ProgressSegmented } from './ProgressSegmented';
import { axeViolations } from '../../test/axe';

describe('ProgressSegmented', () => {
  it('fills the done segments', () => {
    const { container } = render(<ProgressSegmented label="Setup" steps={6} done={2} />);
    expect(screen.getByRole('progressbar', { name: 'Setup' })).toHaveAttribute('aria-valuetext', '2 of 6');
    expect(container.querySelectorAll('[data-done]')).toHaveLength(2);
    expect(container.firstChild?.childNodes).toHaveLength(6);
  });

  it('keeps done inside the step count', () => {
    render(<ProgressSegmented label="Setup" steps={4} done={9} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '4');
  });

  it('has no axe violations', async () => {
    const { container } = render(<ProgressSegmented label="Setup" done={3} tone="success" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
