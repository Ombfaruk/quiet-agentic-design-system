import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Composer } from './Composer';
import { IconButton } from '../icon-button/IconButton';
import { Button } from '../button/Button';
import { FileRow } from '../file-row/FileRow';

const tools = (
  <>
    <IconButton icon="attach" label="Attach a file" variant="ghost" size="sm" />
    <IconButton icon="at" label="Mention a person or record" variant="ghost" size="sm" />
    <Button variant="ghost" size="sm" leftIcon="globe">Research</Button>
  </>
);
const model = <Button variant="ghost" size="sm" rightIcon="chevron-down">Fast</Button>;

const meta = {
  title: 'Components/AI/Composer',
  component: Composer,
  args: { value: '', onValueChange: () => {}, onSubmit: () => {}, placeholder: 'Ask about your pipeline, or type / for commands', tools, model },
  parameters: {
    docs: { description: { component: `**What it is:** where the person writes to the agent: text, attachments, tools, model and Send. Figma: Composer.

**Use for:** the bottom of a chat or the middle of an empty start page. While the agent runs, Send turns into Stop. When the chat can't take messages, blocked replaces it with the reason and one way forward.

**Never:** send on an empty message; hide Stop while the agent runs; disable the composer without saying why (use blocked).

**Checks:** the text box is labelled "Message". Enter sends and Shift+Enter adds a line (not while an input method is composing). Send is disabled until there is text. The box grows with the text up to a set height.` } },
  },
} satisfies Meta<typeof Composer>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live({ withFile }: { withFile?: boolean }) {
  const [v, setV] = useState('');
  const [running, setRunning] = useState(false);
  return (
    <Composer
      value={v}
      onValueChange={setV}
      onSubmit={() => { setV(''); setRunning(true); }}
      running={running}
      onStop={() => setRunning(false)}
      placeholder="Ask about your pipeline, or type / for commands"
      tools={tools}
      model={model}
      attachments={withFile ? <FileRow layout="chip" name="Renewals_Q4.xlsx" meta="240 KB" /> : undefined}
    />
  );
}

export const Playground: Story = { render: () => <Live /> };
export const WithAttachment: Story = { render: () => <Live withFile /> };
export const Running: Story = { args: { value: 'Which renewals are at risk?', running: true } };
export const Blocked: Story = {
  args: { blocked: { title: 'This chat is archived', reason: 'Archived chats are read-only. Restore it to keep going.', actionLabel: 'Restore chat', onAction: () => {} } },
};
