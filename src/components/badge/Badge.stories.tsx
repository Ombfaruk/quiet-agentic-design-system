import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, badgeTones, type BadgeLook, type BadgeTone } from './Badge';

const tones = Object.keys(badgeTones) as BadgeTone[];
const looks: BadgeLook[] = ['subtle', 'solid', 'outline'];

const meta = {
  title: 'Components/Base/Badge',
  component: Badge,
  args: { children: 'Active', tone: 'success', look: 'subtle', size: 'sm' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a small status or category label. Figma: Badge.

**Use for:** status (info, success, warning, caution, critical, neutral) and categories (violet, magenta, cyan, teal, indigo, lime).

**Never:** make it clickable; use color as the only signal of meaning (keep the word).

**Checks:** one or two words. Heights use the newPart tokens \`badge/height-sm\` (18) and \`badge/height-md\` (22), which are not Figma variables yet.`,
      },
    },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithDot: Story = { args: { dot: true } };
export const WithIcon: Story = { args: { icon: 'check' } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {tones.map((tone) => (
        <div key={tone} className="flex items-center gap-8">
          {looks.map((look) => (
            <Badge key={look} tone={tone} look={look} dot>{tone}</Badge>
          ))}
          {looks.map((look) => (
            <Badge key={`md-${look}`} tone={tone} look={look} size="md" icon="check">{tone}</Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
