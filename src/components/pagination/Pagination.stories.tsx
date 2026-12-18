import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

const meta = {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  args: { kind: 'range', page: 1, pageSize: 50, total: 1240 },
  parameters: {
    docs: { description: { component: `**What it is:** moves through pages. range shows "1–50 of 1,240" with previous and next; dots show which slide or step you're on. Figma: Pagination.

**Use for:** range under tables and long lists; dots for carousels and onboarding.

**Never:** use numbered page links for data tables (people jump with filters, not page 7); use dots for more than about seven pages.

**Checks:** a nav named "Pagination". The range text is a polite live region so the change is read out. Buttons are disabled at the ends. Dots are buttons named "Page n" with aria-current="step".` } },
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

function Live({ kind }: { kind: 'range' | 'dots' }) {
  const [page, setPage] = useState(1);
  return kind === 'range'
    ? <Pagination page={page} pageSize={50} total={1240} onPageChange={setPage} />
    : <Pagination kind="dots" page={page} total={5} onPageChange={setPage} label="Slides" />;
}

export const Playground: Story = {};
export const Range: Story = { render: () => <Live kind="range" /> };
export const Dots: Story = { render: () => <Live kind="dots" /> };
