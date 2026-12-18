import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tag } from './Tag';
import { badgeTones, type BadgeTone } from '../badge/Badge';

const meta = {
  title: 'Components/Display/Tag',
  component: Tag,
  args: { children: 'Design', tone: 'violet' },
  parameters: { docs: { description: { component: `**What it is:** a neutral pill with a colored dot. Figma: Tag.

**Use for:** categories and labels a person picks, such as project areas or topics. Pass \`onRemove\` to make it removable.

**Never:** use it for status (use Badge); color the whole tag; make the whole tag a button.

**Checks:** the remove button is named "Remove {label}" by default. Height comes from \`badge/height-md\` (NewPart).` } } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {(Object.keys(badgeTones) as BadgeTone[]).map((t) => <Tag key={t} tone={t}>{t}</Tag>)}
    </div>
  ),
};

function Removable() {
  const [tags, setTags] = useState(['Design', 'Research', 'Growth']);
  return (
    <div className="flex flex-wrap gap-8">
      {tags.map((t) => <Tag key={t} tone="info" onRemove={() => setTags((x) => x.filter((y) => y !== t))}>{t}</Tag>)}
    </div>
  );
}
export const RemovableTags: Story = { render: () => <Removable /> };

