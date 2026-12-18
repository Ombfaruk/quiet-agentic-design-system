import type { Meta, StoryObj } from '@storybook/react-vite';
import tokens from '../../tokens/tokens.json';

/** Token names map 1:1 to Figma variables: `surface/canvas` → `--surface-canvas` → `bg-surface-canvas`. */
const meta: Meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
};
export default meta;

const v = (name: string) => `--${name.replace(/\//g, '-')}`;
const isColor = (name: string) =>
  /^(surface|text|icon|border|interactive|status|data|overlay|tile|card|shadow)\//.test(name) || name.includes('-bg') || name.includes('-fg');

const Row = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-12 py-6 border-b border-border-subtle">
    {children}
    <code className="type-mono-12 text-text-secondary">{v(name)}</code>
  </div>
);

export const Colors: StoryObj = {
  render: () => (
    <div className="grid grid-cols-2 gap-x-24">
      {Object.keys(tokens.theme.tokens).filter(isColor).map((n) => (
        <Row key={n} name={n}>
          <span className="size-24 shrink-0 rounded-6 border border-border-subtle" style={{ background: `var(${v(n)})` }} />
        </Row>
      ))}
    </div>
  ),
};

export const Density: StoryObj = {
  render: () => (
    <div>
      {Object.keys(tokens.density.tokens).map((n) => (
        <Row key={n} name={n}>
          <span className="h-8 shrink-0 rounded-2 bg-interactive-primary" style={{ width: `var(${v(n)})` }} />
        </Row>
      ))}
    </div>
  ),
};

export const Typography: StoryObj = {
  render: () => (
    <div>
      {Object.keys(tokens.textStyles).map((n) => (
        <div key={n} className="flex items-baseline gap-16 py-8 border-b border-border-subtle">
          <code className="type-mono-12 text-text-tertiary w-[200px] shrink-0">type-{n.replace(/\//g, '-')}</code>
          <span className={`type-${n.replace(/\//g, '-')} text-text-primary`}>The quick brown fox</span>
        </div>
      ))}
    </div>
  ),
};

export const Elevation: StoryObj = {
  render: () => (
    <div className="flex gap-24 p-24 bg-surface-canvas">
      {Object.keys(tokens.effects).filter((n) => n.startsWith('elevation')).map((n) => (
        <div key={n} className="size-[140px] rounded-card-radius bg-surface-raised flex items-end p-12" style={{ boxShadow: `var(${v(n)})` }}>
          <code className="type-mono-12 text-text-secondary">{v(n)}</code>
        </div>
      ))}
    </div>
  ),
};
