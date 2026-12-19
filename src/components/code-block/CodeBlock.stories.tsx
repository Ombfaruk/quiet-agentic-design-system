import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from './CodeBlock';

const ts = `// Draft one email per renewal over $100k
import { draftEmail } from './mail';

export async function sendRenewals(deals: Deal[]) {
  const big = deals.filter((d) => d.amount > 100_000);
  for (const deal of big) {
    await draftEmail(deal.owner, 'Renewal: ' + deal.name);
  }
  return big.length;
}`;

const meta = {
  title: 'Components/AI/Code block',
  component: CodeBlock,
  args: { code: ts, language: 'ts', filename: 'send-renewals.ts', showLineNumbers: true, maxLines: 12 },
  decorators: [(S) => <div className="max-w-message-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** code with its language, file name, a copy button and line numbers, coloured with status text tokens. Long code collapses to a Show all row. Figma: Code block.

**Use for:** code, commands, queries and config in AI answers, docs and tool results.

**Never:** put prose in it; set colours by hand (keywords, strings, numbers, functions and comments use the syntax tokens); show more than about 12 lines before Show all in a chat; use it for one short command inside a sentence (use \`code\` inline).

**Checks:** the copy button is named "Copy code" and announces "Copied"; the code area is a focusable, named region so keyboard users can scroll it; Show all is a button with aria-expanded; line numbers are hidden from screen readers.` } },
  },
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Collapsed: Story = { args: { maxLines: 5 } };

export const Languages: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <CodeBlock language="bash" code={'# install and run checks\nnpm install\nnpm run check'} />
      <CodeBlock language="python" filename="score.py" code={'def score(deal):\n    # weight by amount\n    return deal.amount * 0.4 + 12'} />
      <CodeBlock language="json" showLineNumbers={false} code={'{ "stage": "renewal", "limit": 25, "active": true }'} />
    </div>
  ),
};
