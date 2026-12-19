import { brands, contrast, themes } from './contrast';

const tones = ['neutral', 'info', 'success', 'warning', 'caution', 'critical', 'violet', 'magenta', 'cyan', 'teal', 'indigo', 'lime'];

/** Text-on-background pairs the components use. WCAG AA for small text is 4.5:1. */
const pairs: [fg: string, bg: string][] = [
  ['text/primary', 'surface/sheet'],
  ['text/secondary', 'surface/sheet'],
  ['text/secondary', 'surface/canvas'],
  ['text/tertiary', 'surface/sheet'],
  ['button/primary-fg', 'button/primary-bg'],
  ['text/primary', 'button/secondary-bg'],
  ['text/primary', 'interactive/soft'],
  ['interactive/on-danger', 'interactive/danger'],
  ['interactive/danger-text', 'surface/sheet'],
  ['text/inverse', 'surface/inverse'],
  ['text/primary', 'overlay/bg'],
  ['text/secondary', 'card/footer-bg'],
  // Added in Sprint 4 (Display)
  ['text/tertiary', 'surface/canvas'],
  ['text/tertiary', 'tile/bg'],
  ['text/tertiary', 'card/bg'],
  ['text/tertiary', 'surface/hover'],
  ['text/secondary', 'tile/bg'],
  ['text/secondary', 'surface/muted'],
  ['text/secondary', 'surface/muted-strong'],
  ['text/primary', 'card/bg'],
  ['interactive/on-primary', 'interactive/primary'],
  // Containers (Sprint 5)
  ['tooltip/fg', 'tooltip/bg'],
  ['text/primary', 'surface/muted'],
  ['text/primary', 'surface/hover'],
  ['text/tertiary', 'overlay/bg'],
  ['text/tertiary', 'card/footer-bg'],
  ['interactive/danger-text', 'overlay/bg'],
  ['interactive/danger-text', 'status/critical/subtle'],
  ['text/secondary', 'status/info/subtle'],
  ['text/primary', 'status/info/subtle'],
  // Navigation (Sprint 6)
  ['text/secondary', 'surface/hover'],
  ['text/primary', 'surface/selected'],
  ['text/tertiary', 'surface/selected'],
  // Data (Sprint 7)
  ['text/primary', 'table/header-bg'],
  ['text/tertiary', 'table/header-bg'],
  ['text/tertiary', 'surface/muted'],
  ['text/primary', 'status/warning/subtle'],
  ['text/primary', 'status/success/subtle'],
  ['text/tertiary', 'status/info/subtle'],
  ['text/tertiary', 'status/warning/subtle'],
  ['text/tertiary', 'status/success/subtle'],
  // AI (Sprint 8)
  ['text/primary', 'status/critical/subtle'],
  ['text/secondary', 'surface/muted-strong'],
  ['status/critical/text', 'surface/sheet'],
  // Workflow (Sprint 9)
  ['status/critical/text', 'surface/muted'],
  ...tones.flatMap((t): [string, string][] => [
    [`status/${t}/text`, `status/${t}/subtle`],
    [`status/${t}/text`, 'surface/sheet'],
    [`status/${t}/on-solid`, `status/${t}/solid`],
  ]),
];

/**
 * Pairs that miss 4.5:1 in the Figma variables today, with their lowest ratio
 * across 3 brands × 2 themes. Fix these in Figma, then remove them here.
 * See docs/contrast-findings.md.
 */
const known: Record<string, number> = {
  'status/lime/on-solid on status/lime/solid': 1.98,
  'status/caution/on-solid on status/caution/solid': 2.15,
  'status/success/on-solid on status/success/solid': 2.28,
  'status/cyan/on-solid on status/cyan/solid': 2.43,
  'status/teal/on-solid on status/teal/solid': 2.49,
  'status/warning/on-solid on status/warning/solid': 2.8,
  'status/magenta/on-solid on status/magenta/solid': 3.53,
  'text/tertiary on surface/sheet': 3.67,
  'text/tertiary on surface/canvas': 3.95,
  'text/tertiary on tile/bg': 3.36,
  'text/tertiary on card/bg': 3.67,
  'text/tertiary on surface/hover': 3.03,
  'interactive/on-primary on interactive/primary': 3.68,
  'text/tertiary on overlay/bg': 3.35,
  'text/tertiary on card/footer-bg': 3.95,
  'interactive/danger-text on status/critical/subtle': 4.41,
  'text/tertiary on surface/selected': 3.02,
  'text/tertiary on table/header-bg': 3.95,
  'text/tertiary on surface/muted': 3.36,
  'text/tertiary on status/info/subtle': 3.1,
  'text/tertiary on status/warning/subtle': 3.3,
  'text/tertiary on status/success/subtle': 3.14,
  'button/primary-fg on button/primary-bg': 3.68,
  'status/info/on-solid on status/info/solid': 3.68,
  'interactive/on-danger on interactive/danger': 3.76,
  'status/critical/on-solid on status/critical/solid': 3.76,
  'status/violet/on-solid on status/violet/solid': 4.23,
  'status/indigo/on-solid on status/indigo/solid': 4.47,
};

const min = (fg: string, bg: string) =>
  Math.min(...brands.flatMap((_, b) => themes.map((_, t) => contrast(fg, bg, b, t))));

describe('token contrast (3 brands × light/dark)', () => {
  it.each(pairs.map(([f, b]) => `${f} on ${b}`))('%s', (key) => {
    const [fg, bg] = key.split(' on ');
    const ratio = min(fg, bg);
    if (key in known) expect(ratio).toBeGreaterThanOrEqual(known[key] - 0.01); // no regressions
    else expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});
