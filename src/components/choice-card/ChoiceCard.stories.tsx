import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChoiceCard } from './ChoiceCard';

const meta = {
  title: 'Components/Inputs/Choice card',
  component: ChoiceCard,
  args: { name: 'workspace', title: 'Team workspace', description: 'Shared inbox, roles and billing for your team', layout: 'vertical' },
  parameters: { docs: { description: { component: `**What it is:** a large radio option with an icon, title and description. Figma: Choice card.

**Use for:** two to four important choices, like a plan or a workspace type, in onboarding or settings.

**Never:** use it for long lists (use Radio or Select); put buttons inside the card.

**Checks:** a native radio inside a label, so the whole card is clickable and arrow keys move between cards with the same \`name\`.` } } },
} satisfies Meta<typeof ChoiceCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllVariants: Story = {
  render: () => (
    <fieldset className="flex flex-col gap-16 border-0 p-0">
      <legend className="sr-only">Workspace</legend>
      <div className="flex gap-12">
        <ChoiceCard name="v" title="Just me" description="A private space for your own work" icon="user" className="w-skeleton-width-block" />
        <ChoiceCard name="v" title="Team workspace" description="Shared inbox, roles and billing" defaultChecked className="w-skeleton-width-block" />
      </div>
      <ChoiceCard name="h" title="Team workspace" description="Shared inbox, roles and billing for your team" layout="horizontal" />
      <ChoiceCard name="h2" title="Disabled" description="Not available on your plan" layout="horizontal" disabled />
    </fieldset>
  ),
};
