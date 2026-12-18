import axe from 'axe-core';

/** Runs axe on a rendered container and returns violations (color contrast is checked in Storybook, not jsdom). */
export async function axeViolations(container: Element) {
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } });
  return result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`);
}
