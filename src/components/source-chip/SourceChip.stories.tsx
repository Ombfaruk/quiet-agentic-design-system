import type { Meta, StoryObj } from '@storybook/react-vite';
import { SourceChip } from './SourceChip';

const meta = {
  title: 'Components/AI/Source chip',
  component: SourceChip,
  args: { index: 1, domain: 'gartner.com', href: '#' },
  parameters: {
    docs: { description: { component: `**What it is:** a numbered link to a source an AI answer used. Figma: Source chip.

**Use for:** citing where each fact came from. The number matches the marker in the answer text.

**Never:** show sources the answer didn't use; show the full URL; number sources in a different order from the text.

**Checks:** a link whose name comes from its visible text with a hidden "Source" before it ("Source 1: gartner.com"), so voice users can say what they see. Open external sources in the same tab unless the person is mid-task.` } },
  },
} satisfies Meta<typeof SourceChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Row: Story = {
  render: () => (
    <div className="flex gap-6">
      <SourceChip index={1} domain="Salesforce" href="#" />
      <SourceChip index={2} domain="gong.io" href="#" />
      <SourceChip index={3} domain="gartner.com" href="#" />
    </div>
  ),
};
