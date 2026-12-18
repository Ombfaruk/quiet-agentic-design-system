import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from '../icon-button/IconButton';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Inputs/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Note', placeholder: 'Add a note for the team', maxLength: 280, showCount: true },
  parameters: { docs: { description: { component: `**What it is:** a multi-line text field with an optional footer. Figma: Textarea.

**Use for:** notes, descriptions and comments.

**Never:** use it for one-line values (use Input).

**Checks:** the count is announced politely. Footer tools should be ghost Icon buttons with labels.` } } },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithFooter: Story = {
  args: {
    footer: (<><IconButton icon="attach" label="Attach a file" variant="ghost" size="xs" /><IconButton icon="at" label="Mention someone" variant="ghost" size="xs" /></>),
  },
};
export const Error: Story = { args: { invalid: true } };
export const Disabled: Story = { args: { disabled: true } };
