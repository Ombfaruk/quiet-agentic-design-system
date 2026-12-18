import type { Decorator, Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

// Sets the three Figma variable modes on the story root.
const withModes: Decorator = (Story, ctx) => {
  const { brand, theme, density } = ctx.globals as Record<string, string>;
  const el = document.documentElement;
  el.dataset.brand = brand;
  el.dataset.theme = theme;
  el.dataset.density = density;
  return <Story />;
};

const preview: Preview = {
  decorators: [withModes],
  globalTypes: {
    brand: {
      description: 'Brand mode',
      toolbar: { title: 'Brand', icon: 'paintbrush', items: ['mono', 'blue', 'forest'], dynamicTitle: true },
    },
    theme: {
      description: 'Theme mode',
      toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
    density: {
      description: 'Density mode',
      toolbar: { title: 'Density', icon: 'grow', items: ['compact', 'default', 'comfortable'], dynamicTitle: true },
    },
  },
  initialGlobals: { brand: 'mono', theme: 'light', density: 'default' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: { test: 'error' },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          'Introduction', 'Getting started', 'For AI agents', 'Changelog',
          'Foundations', ['Tokens', 'Icons'],
          'Components', ['Base', 'Actions', 'Inputs', 'Display', 'Containers', 'Navigation', 'Data', 'AI', 'Workflow'],
          'Patterns',
        ],
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
