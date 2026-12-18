import type { Meta, StoryObj } from '@storybook/react-vite';
import { iconNames } from '../../icons';
import { IconTile, iconTileSizes, iconTileTones, type IconTileSize, type IconTileTone } from './IconTile';

const meta = {
  title: 'Components/Base/Icon tile',
  component: IconTile,
  args: { icon: 'folder', tone: 'info', size: 32 },
  argTypes: { icon: { control: 'select', options: iconNames } },
  parameters: {
    docs: {
      description: {
        component: `**What it is:** an icon on a tinted rounded square. Figma: Icon tile.

**Use for:** the leading visual of a list row, card or empty state.

**Never:** make it clickable (use Icon button); mix many tones in one list without a reason.

**Checks:** decorative by default; pass \`label\` when it carries meaning on its own. Icon sizes 14, 16 and 20 follow the tile sizes 24, 32 and 40.`,
      },
    },
  },
} satisfies Meta<typeof IconTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(Object.keys(iconTileTones) as IconTileTone[]).map((tone) => (
        <div key={tone} className="flex items-center gap-12">
          {(Object.keys(iconTileSizes).map(Number) as IconTileSize[]).map((size) => (
            <IconTile key={size} tone={tone} size={size} label={tone} />
          ))}
        </div>
      ))}
    </div>
  ),
};
