import type { Meta, StoryObj } from '@storybook/react-vite';
import { AvatarGroup, avatarGroupSizes, type AvatarGroupSize } from './AvatarGroup';

const people = [
  { initials: 'OA', name: 'Omar Faruk', tone: 'info' as const },
  { initials: 'EC', name: 'Eva Chou', tone: 'violet' as const },
  { initials: 'ZW', name: 'Zeyu Wang', tone: 'teal' as const },
  { initials: 'NA', name: 'Nahed', tone: 'lime' as const },
  { initials: 'SA', name: 'Sufian Abu', tone: 'magenta' as const },
  { initials: 'YB', name: 'Yazan', tone: 'neutral' as const },
  { initials: 'SY', name: 'Sayed', tone: 'info' as const },
];

const meta = {
  title: 'Components/Base/Avatar group',
  component: AvatarGroup,
  args: { people, max: 3, size: 24, label: 'Assignees' },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** overlapping avatars with a "+N" count. Figma: Avatar group.

**Use for:** assignees, watchers or members in a tight space.

**Never:** show more than about five before the count; use it for a single person (use Avatar).

**Checks:** give the group a \`label\`. Overlaps (5, 6 and 8) are the newPart tokens \`avatar-group/overlap-*\`.`,
      },
    },
  },
} satisfies Meta<typeof AvatarGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      {(Object.keys(avatarGroupSizes).map(Number) as AvatarGroupSize[]).map((size) => (
        <AvatarGroup key={size} people={people} size={size} label={`Size ${size}`} />
      ))}
    </div>
  ),
};
