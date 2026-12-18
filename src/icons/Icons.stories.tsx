import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, iconNames, type IconSize } from '.';

const meta = {
  title: 'Foundations/Icons',
  component: Icon,
  args: { name: 'plus', size: 20 },
  argTypes: { name: { control: 'select', options: iconNames } },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** the 78 stroke icons from the Figma Icons page, drawn in \`currentColor\` with a 1.25 stroke.

**Use:** \`<Icon name="plus" />\` or the named component \`<PlusIcon />\`. Sizes 12, 14, 16, 18, 20, 24.

**Never:** fill icons; go above a 1.5 stroke; leave a meaningful standalone icon without \`label\`.`,
      },
    },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Gallery: Story = {
  render: () => (
    <div className="grid grid-cols-6 gap-8 text-icon-secondary">
      {iconNames.map((n) => (
        <div key={n} className="flex flex-col items-center gap-6 p-12 rounded-8 border border-border-subtle">
          <Icon name={n} />
          <code className="type-mono-12 text-text-tertiary">{n}</code>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-16 text-icon-primary">
      {([12, 14, 16, 18, 20, 24] as IconSize[]).map((s) => <Icon key={s} name="settings" size={s} label={`settings ${s}`} />)}
    </div>
  ),
};
