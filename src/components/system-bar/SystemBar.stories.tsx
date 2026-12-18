import type { Meta, StoryObj } from '@storybook/react-vite';
import { SystemBar, type SystemBarTone } from './SystemBar';

const meta = {
  title: 'Components/Containers/System bar',
  component: SystemBar,
  args: { tone: 'neutral', children: 'Scheduled maintenance tonight at 11 PM', actionLabel: 'Details' },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `**What it is:** a full-width strip above the app for something that affects the whole session. Figma: System bar.

**Use for:** viewing as another user (inverse), billing problems (critical), maintenance or limits (neutral, warning).

**Never:** show page-level messages (use Callout); show more than one bar; use it for marketing.

**Checks:** it is a region named "System message" by default; pass label when there is more than one kind. Keep the message to one line and at most one action.` } },
  },
} satisfies Meta<typeof SystemBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const examples: { tone: SystemBarTone; text: string; action: string }[] = [
  { tone: 'neutral', text: 'Scheduled maintenance tonight at 11 PM', action: 'Details' },
  { tone: 'inverse', text: "You're viewing the workspace as Maya Chen", action: 'Stop viewing' },
  { tone: 'warning', text: "You've used 90% of this month's AI credits", action: 'Add credits' },
  { tone: 'critical', text: "Your last payment didn't go through", action: 'Update card' },
];

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {examples.map((e) => (
        <SystemBar key={e.tone} tone={e.tone} actionLabel={e.action} label={`${e.tone} message`}>
          {e.text}
        </SystemBar>
      ))}
    </div>
  ),
};
