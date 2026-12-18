import type { Meta, StoryObj } from '@storybook/react-vite';
import { LegendItem, type LegendSeries } from './LegendItem';

const meta = {
  title: 'Components/Display/Legend item',
  component: LegendItem,
  args: { shape: 'square', series: 1, label: 'Revenue', value: '$48,200' },
  parameters: { docs: { description: { component: `**What it is:** a color mark and a series name. Figma: Legend item.

**Use for:** chart legends. Put several in a row or a list above or beside the chart.

**Never:** use data colors for status; show a legend for a chart with one series.

**Checks:** the swatch is decorative, so the label must name the series. Keep series numbers in the same order as the chart.` } } },
} satisfies Meta<typeof LegendItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllShapes: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      {(['square', 'line', 'dot'] as const).map((shape) => (
        <div key={shape} className="flex flex-wrap gap-16">
          {([1, 2, 3, 4, 5, 6, 7, 8] as LegendSeries[]).map((s) => <LegendItem key={s} shape={shape} series={s} label={`Series ${s}`} value={`${s * 10}%`} />)}
        </div>
      ))}
    </div>
  ),
};

