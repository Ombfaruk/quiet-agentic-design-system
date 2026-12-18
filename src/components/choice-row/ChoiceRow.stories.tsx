import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../checkbox/Checkbox';
import { Switch } from '../switch/Switch';
import { Radio } from '../radio/Radio';
import { ChoiceRow } from './ChoiceRow';

const meta = {
  title: 'Components/Inputs/Choice row',
  component: ChoiceRow,
  args: { control: <Checkbox value="on" />, label: 'Email me when a deal moves', description: 'One message per deal, not per change' },
  parameters: { docs: { description: { component: `**What it is:** a Checkbox, Radio or Switch with its label and description. Figma: Choice row.

**Use for:** settings lists and form options.

**Never:** put actions or links inside the label.

**Checks:** the control is named by the label and described by the description; clicking the text works the control. Switches usually sit on the right.` } } },
} satisfies Meta<typeof ChoiceRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <div className="flex w-overlay-width-sm flex-col gap-16">
      <ChoiceRow control={<Checkbox value="on" />} label="Checkbox left" description="With a description" />
      <ChoiceRow control={<Radio name="r" defaultChecked />} label="Radio left" />
      <ChoiceRow control={<Switch checked />} label="Switch right" description="Applies at once" controlSide="right" />
    </div>
  ),
};
