import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, avatarSizes, avatarTones, type AvatarSize, type AvatarTone } from './Avatar';

const meta = {
  title: 'Components/Base/Avatar',
  component: Avatar,
  args: { initials: 'OA', name: 'Omar Faruk', tone: 'neutral', size: 32 },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** a person's initials in a tinted circle. Figma: Avatar.

**Use for:** showing who owns, assigned or wrote something.

**Never:** put more than two letters in it; use the tone to mean status.

**Checks:** pass \`name\` so screen readers hear the full name. Sizes 20, 24, 32 and 40 map to Micro/10, Label/11, Body/13 and Body/14 Medium.`,
      },
    },
  },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(Object.keys(avatarTones) as AvatarTone[]).map((tone) => (
        <div key={tone} className="flex items-center gap-12">
          {(Object.keys(avatarSizes).map(Number) as AvatarSize[]).map((size) => (
            <Avatar key={size} initials="OA" tone={tone} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
