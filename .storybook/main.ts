import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  // Sidebar order (Storybook 11 reads sorting from main, not preview).
  storySorts: [
    {
      order: [
        'Introduction', 'Showcase', 'Getting started', 'For AI agents', 'Changelog',
        'Foundations', ['Tokens', 'Icons'],
        'Components', ['Base', 'Actions', 'Inputs', 'Display', 'Containers', 'Navigation', 'Data', 'AI', 'Workflow'],
        'Patterns',
      ],
    },
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  // GitHub Pages serves the site from /<repo>/.
  viteFinal: async (cfg) => ({ ...cfg, base: process.env.STORYBOOK_BASE ?? cfg.base }),
};

export default config;
