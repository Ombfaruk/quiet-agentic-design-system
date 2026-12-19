import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContextMeter } from './ContextMeter';
import { Button } from '../button/Button';

const meta = {
  title: 'Components/AI/Context meter',
  component: ContextMeter,
  args: { used: 48_000, limit: 200_000, inputTokens: 41_200, outputTokens: 6_800, cacheRead: 12_000, cost: '$0.42', layout: 'trigger', warnAt: 0.75, side: 'bottom', align: 'start', defaultOpen: true },
  decorators: [(S) => <div className="min-h-overlay-width-sm"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** how full the model's context window is, with tokens in and out, cache and cost. Figma: Context meter.

**Use for:** the composer toolbar or a chat header (trigger), so people see when a long chat is about to lose its early turns; the card on its own in a usage or settings panel.

**Never:** show it as a progress bar the person must act on at every turn; turn it amber before \`warnAt\`; leave the full state without a way out (pass \`actions\`, such as Summarise chat and New chat).

**Checks:** the trigger is a button named with the level ("Context window: 24% used") with aria-expanded; the card is a dialog named by its title, closes on Escape and returns focus; the bar is a named progressbar; levels change colour and text, never colour alone.` } },
  },
} satisfies Meta<typeof ContextMeter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Levels: Story = {
  render: () => (
    <div className="flex items-start gap-16">
      <ContextMeter layout="card" used={48_000} limit={200_000} inputTokens={41_200} outputTokens={6_800} cacheRead={12_000} cost="$0.42" />
      <ContextMeter layout="card" used={164_000} limit={200_000} inputTokens={148_900} outputTokens={15_100} cacheRead={96_000} cost="$1.86" />
      <ContextMeter
        layout="card"
        used={200_000}
        limit={200_000}
        inputTokens={181_400}
        outputTokens={18_600}
        cacheRead={120_000}
        cost="$2.31"
        actions={
          <>
            <Button variant="secondary" size="sm">Summarise chat</Button>
            <Button size="sm">New chat</Button>
          </>
        }
      />
    </div>
  ),
};

export const Triggers: Story = {
  render: () => (
    <div className="flex gap-8">
      <ContextMeter used={48_000} limit={200_000} />
      <ContextMeter used={164_000} limit={200_000} />
      <ContextMeter used={200_000} limit={200_000} />
    </div>
  ),
};
