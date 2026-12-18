import type { Meta, StoryObj } from '@storybook/react-vite';
import { LogoMark, logoMarkSizes, type LogoMarkSize } from './LogoMark';

const sizes = Object.keys(logoMarkSizes).map(Number) as LogoMarkSize[];

const meta = {
  title: 'Components/Base/Logo mark',
  component: LogoMark,
  args: { children: 'A', size: 24, look: 'solid', label: 'Acme' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a product's mark on a rounded square. Figma: Logo mark.

**Use for:** the top of a sidebar, a workspace switcher, an app in a list.

**Never:** stretch a wide logo into it; use one letter or a square SVG.

**Checks:** pass \`label\` with the product name unless the name sits next to it. The 20 size uses Label/11 Medium; Figma doesn't specify it yet.`,
      },
    },
  },
} satisfies Meta<typeof LogoMark>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <div className="flex items-center gap-12">{sizes.map((s) => <LogoMark key={s} size={s} label="Acme" />)}</div>
      <div className="flex items-center gap-12">{sizes.map((s) => <LogoMark key={s} size={s} look="outline" label="Acme" />)}</div>
    </div>
  ),
};
