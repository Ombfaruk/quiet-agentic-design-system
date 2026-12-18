import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserMessage } from './UserMessage';
import { FileRow } from '../file-row/FileRow';

const meta = {
  title: 'Components/AI/User message',
  component: UserMessage,
  args: { children: 'Which renewals are at risk this quarter, and why?' },
  decorators: [(S) => <div className="max-w-message-width"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** what the person asked, in a bubble on the right. Figma: User message.

**Use for:** each message the person sends. Attachments sit above the bubble as File row chips.

**Never:** put actions inside the bubble; colour it with the brand; show the person's avatar on every message.

**Checks:** a hidden "You:" is read before the text so screen reader users know who wrote it. Line breaks are kept.` } },
  },
} satisfies Meta<typeof UserMessage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithAttachment: Story = {
  args: { attachments: <FileRow layout="chip" name="Renewals_Q4.xlsx" meta="240 KB" /> },
};
