import type { Meta, StoryObj } from '@storybook/react-vite';
import { TriggerPill } from './TriggerPill';

const meta = {
  title: 'Components/Workflow/Trigger pill',
  component: TriggerPill,
  args: { kind: 'event', children: 'Deal stage changes' },
  parameters: {
    docs: { description: { component: `**What it is:** the dark pill at the top of a workflow that says what starts it, as the start of a sentence. Figma: Trigger pill.

**Use for:** event ("When Deal stage changes"), schedule ("Every Monday at 9 AM") and manual ("When I click Run").

**Never:** put more than one trigger in a pill; write the event as a code name (deal.stage_changed); use it anywhere but the top of a flow.

**Checks:** plain text, read in order as one sentence. The icon is decorative.` } },
  },
} satisfies Meta<typeof TriggerPill>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-8">
      <TriggerPill>Deal stage changes</TriggerPill>
      <TriggerPill kind="schedule">Monday at 9 AM</TriggerPill>
      <TriggerPill kind="manual">I click Run</TriggerPill>
    </div>
  ),
};
