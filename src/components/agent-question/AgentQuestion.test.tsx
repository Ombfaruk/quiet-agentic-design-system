import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AgentQuestion } from './AgentQuestion';
import { axeViolations } from '../../test/axe';

const options = [
  { value: 'all', label: 'All 12 renewals', description: 'One email each' },
  { value: 'big', label: 'Only the 5 over $100k' },
  { value: 'pick', label: 'Let me pick' },
];

describe('AgentQuestion', () => {
  it('picks with a click and continues with the value', async () => {
    const onSubmit = vi.fn();
    render(<AgentQuestion question="Which renewals?" options={options} onSubmit={onSubmit} step={1} total={2} />);
    expect(screen.getByRole('radiogroup', { name: 'Which renewals?' })).toBeInTheDocument();
    expect(screen.getByText('1 of 2')).toBeInTheDocument();
    const go = screen.getByRole('button', { name: 'Continue' });
    expect(go).toBeDisabled();
    await userEvent.click(screen.getByRole('radio', { name: /Only the 5/ }));
    await userEvent.click(go);
    expect(onSubmit).toHaveBeenCalledWith({ value: 'big' });
  });

  it('picks with number keys and continues with Enter', async () => {
    const onSubmit = vi.fn();
    render(<AgentQuestion question="Which renewals?" options={options} onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('radio', { name: /All 12/ }));
    await userEvent.keyboard('3');
    expect(screen.getByRole('radio', { name: /Let me pick/ })).toBeChecked();
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledWith({ value: 'pick' });
  });

  it('takes a typed answer instead of an option', async () => {
    const onSubmit = vi.fn();
    render(<AgentQuestion question="Which renewals?" options={options} onSubmit={onSubmit} />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Your own answer' }), 'Only EMEA{Enter}');
    expect(onSubmit).toHaveBeenCalledWith({ other: 'Only EMEA' });
  });

  it('shows the answer in one line when answered', async () => {
    const onEdit = vi.fn();
    render(<AgentQuestion state="answered" question="Which renewals?" options={options} answer="Only the 5 over $100k" onEdit={onEdit} />);
    expect(screen.getByRole('region', { name: 'Your answer' })).toHaveTextContent('Only the 5 over $100k');
    await userEvent.click(screen.getByRole('button', { name: 'Change' }));
    expect(onEdit).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <AgentQuestion question="Which renewals?" context="I found 12." options={options} defaultValue="big" onSkip={() => {}} step={1} total={2} />
        <AgentQuestion state="answered" question="Which renewals?" options={options} answer="All" onEdit={() => {}} />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
