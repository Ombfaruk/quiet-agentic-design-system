import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type ButtonSize, type ButtonVariant } from './Button';

const variants: ButtonVariant[] = ['primary', 'secondary', 'soft', 'ghost', 'danger', 'danger-outline', 'inverse'];
const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  args: { children: 'Button', variant: 'primary', size: 'md' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** the main action control. Figma: Button.

**Use for:** one clear action per area. One primary per view; secondary/ghost for the rest.

**Never:** use danger for anything that isn't destructive; put two primaries side by side; style hover/focus with props (CSS handles them).

**Checks:** label is a verb; icon-only actions use IconButton; disabled buttons explain why nearby.`,
      },
    },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithIcons: Story = { args: { leftIcon: 'plus', children: 'New project' } };
export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-12">
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={size} leftIcon="plus">
              {variant} {size}
            </Button>
          ))}
          <Button variant={variant} disabled>Disabled</Button>
        </div>
      ))}
    </div>
  ),
};
