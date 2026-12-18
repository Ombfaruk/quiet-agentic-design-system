import type { Meta, StoryObj } from '@storybook/react-vite';
import { Connector } from './Connector';

const meta = {
  title: 'Components/Workflow/Connector',
  component: Connector,
  args: { kind: 'add', onAdd: () => {} },
  parameters: {
    docs: { description: { component: `**What it is:** the line between two Node cards. plain joins them, add has a plus to insert a step, branch splits into two labelled paths. Figma: Connector.

**Use for:** vertical workflows built from Node cards. Use add between every pair while editing, plain when read-only.

**Never:** draw connectors as free lines on a canvas without a keyboard way to add steps; label branches with anything longer than two words.

**Checks:** lines are hidden from screen readers. The plus button needs a name that says where the step goes ("Add a step after Big deal?").` } },
  },
} satisfies Meta<typeof Connector>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Kinds: Story = {
  render: () => (
    <div className="flex items-start gap-40">
      <Connector />
      <Connector kind="add" addLabel="Add a step" />
      <Connector kind="branch" />
    </div>
  ),
};
