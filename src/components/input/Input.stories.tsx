import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Components/Inputs/Input',
  component: Input,
  args: { placeholder: 'Search projects', 'aria-label': 'Search projects', size: 'md' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a single-line text field. Figma: Input.

**Use for:** short text, search, email, numbers. Leading icon for search; trailing slot for units or a shortcut hint.

**Never:** use placeholder as the label; show the error state without a message next to it.

**Checks:** every input has a visible label or aria-label; \`invalid\` sets aria-invalid.`,
      },
    },
  },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithIcon: Story = { args: { leadingIcon: 'search', trailing: '⌘K' } };
export const Error: Story = { args: { invalid: true, defaultValue: 'not-an-email' } };
export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-16 w-overlay-width-lg">
      {(['sm', 'md', 'lg'] as const).flatMap((size) => [
        <Input key={`${size}a`} size={size} aria-label={`${size} default`} placeholder={`Size ${size}`} leadingIcon="search" />,
        <Input key={`${size}b`} size={size} aria-label={`${size} error`} defaultValue="Error" invalid />,
        <Input key={`${size}c`} size={size} aria-label={`${size} disabled`} placeholder="Disabled" disabled />,
      ])}
    </div>
  ),
};
