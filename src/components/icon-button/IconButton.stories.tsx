import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton, type IconButtonVariant } from './IconButton';
import type { ButtonSize } from '../button/Button';

const variants: IconButtonVariant[] = ['primary', 'secondary', 'soft', 'ghost', 'danger-outline', 'inverse'];
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta = {
  title: 'Components/Actions/Icon button',
  component: IconButton,
  args: { icon: 'settings', label: 'Settings', variant: 'ghost', size: 'md' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a square button with only an icon. Figma: Icon button.

**Use for:** toolbar and row actions where the icon is well known (close, more, edit).

**Never:** leave out \`label\` (it is the accessible name and tooltip); use it for the main action of a page.

**Checks:** label says the action, not the icon name.`,
      },
    },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-12">
          {sizes.map((size) => <IconButton key={size} variant={variant} size={size} icon="plus" label={`Add ${variant} ${size}`} />)}
          <IconButton variant={variant} icon="plus" label="Add (disabled)" disabled />
        </div>
      ))}
    </div>
  ),
};
