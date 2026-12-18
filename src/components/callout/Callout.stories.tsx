import type { Meta, StoryObj } from '@storybook/react-vite';
import { Callout, type CalloutTone } from './Callout';
import { Button } from '../button/Button';

const meta = {
  title: 'Components/Containers/Callout',
  component: Callout,
  args: { tone: 'info', layout: 'inline', title: 'Gmail sync is paused', description: 'Reconnect to keep new emails flowing into leads.' },
  parameters: { docs: { description: { component: `**What it is:** a tinted message inside a page or card that stays until it is fixed or dismissed. Figma: Callout.

**Use for:** a state of this page the person should know about (sync paused, trial ending, a field that needs review).

**Never:** confirm an action that just happened (use Toast); cover the whole app (use System bar); stack more than one per area.

**Variants:** six tones; inline puts actions on the right, stacked puts them under the text for long copy.

**Checks:** the icon is decorative, so the title must carry the meaning. At most two secondary xs actions.` } } },
} satisfies Meta<typeof Callout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { actions: <Button size="xs" variant="secondary">Reconnect</Button>, onDismiss: () => {} },
};

const tones: CalloutTone[] = ['neutral', 'info', 'success', 'warning', 'critical', 'violet'];

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {tones.map((tone) => (
        <Callout key={tone} tone={tone} title={`${tone[0]?.toUpperCase()}${tone.slice(1)} callout`} description="One line that says what to do next." />
      ))}
    </div>
  ),
};

export const Stacked: Story = {
  args: {
    layout: 'stacked',
    tone: 'warning',
    title: 'Your trial ends on Friday',
    description: 'Add a card before then to keep your pipeline, automations and email history.',
    actions: (
      <>
        <Button size="xs" variant="secondary">Add card</Button>
        <Button size="xs" variant="ghost">See plans</Button>
      </>
    ),
    onDismiss: () => {},
  },
};
