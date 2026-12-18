import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PromptChip } from './PromptChip';
import { axeViolations } from '../../test/axe';

describe('PromptChip', () => {
  it('is a button with prompt and meta', async () => {
    const onClick = vi.fn();
    render(<PromptChip icon="chart" prompt="Summarise pipeline changes" meta="Uses Salesforce" onClick={onClick} />);
    const btn = screen.getByRole('button', { name: /Summarise pipeline changes/ });
    expect(btn).toHaveTextContent('Uses Salesforce');
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(<PromptChip prompt="Summarise pipeline changes" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
