import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CodeBlock, highlightLine } from './CodeBlock';
import { axeViolations } from '../../test/axe';

const code = Array.from({ length: 15 }, (_, i) => `const n${i} = ${i}; // line ${i + 1}`).join('\n');

describe('CodeBlock', () => {
  it('colours keywords, strings, numbers, functions and comments from tokens', () => {
    const { container } = render(<code>{highlightLine("const x = run('a', 42); // done", 'ts')}</code>);
    expect(container.querySelector('.text-status-violet-text')).toHaveTextContent('const');
    expect(container.querySelector('.text-status-info-text')).toHaveTextContent('run');
    expect(container.querySelector('.text-status-success-text')).toHaveTextContent("'a'");
    expect(container.querySelector('.text-status-warning-text')).toHaveTextContent('42');
    expect(container.querySelector('.text-text-tertiary')).toHaveTextContent('// done');
  });

  it('uses # comments for Python and shell', () => {
    const { container } = render(<code>{highlightLine('x = 1  # note', 'python')}</code>);
    expect(container.querySelector('.text-text-tertiary')).toHaveTextContent('# note');
  });

  it('shows the language and file name, and collapses long code', async () => {
    render(<CodeBlock code={code} language="ts" filename="numbers.ts" maxLines={10} />);
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'numbers.ts' })).toBeInTheDocument();
    expect(screen.queryByText('// line 15')).not.toBeInTheDocument();
    const more = screen.getByRole('button', { name: 'Show all 15 lines' });
    await userEvent.click(more);
    expect(screen.getByText('// line 15')).toBeInTheDocument();
    expect(more).toHaveAttribute('aria-expanded', 'true');
  });

  it('copies the code and says so', async () => {
    const user = userEvent.setup();
    const onCopy = vi.fn();
    render(<CodeBlock code="npm install" language="bash" onCopy={onCopy} />);
    await user.click(screen.getByRole('button', { name: 'Copy code' }));
    expect(await navigator.clipboard.readText()).toBe('npm install');
    expect(onCopy).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<CodeBlock code={code} language="ts" filename="numbers.ts" />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
