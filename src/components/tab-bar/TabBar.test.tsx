import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TabBar, type TabBarItem } from './TabBar';
import { axeViolations } from '../../test/axe';

const tabs: TabBarItem[] = [
  { value: 'activity', label: 'Activity', count: 24 },
  { value: 'notes', label: 'Notes' },
  { value: 'files', label: 'Files', disabled: true },
  { value: 'tasks', label: 'Tasks' },
];

function Demo({ onChange }: { onChange?: (v: string) => void }) {
  const [v, setV] = useState('activity');
  return (
    <>
      <TabBar label="Record sections" tabs={tabs} value={v} onChange={(n) => { setV(n); onChange?.(n); }} idBase="rec" />
      {tabs.map((t) => (
        <div key={t.value} role="tabpanel" id={`rec-panel-${t.value}`} aria-labelledby={`rec-tab-${t.value}`} hidden={t.value !== v}>
          {t.value} panel
        </div>
      ))}
    </>
  );
}

describe('TabBar', () => {
  it('selects a tab on click', async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole('tab', { name: 'Notes' }));
    expect(screen.getByRole('tab', { name: 'Notes' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Notes' })).toHaveAttribute('aria-controls', 'rec-panel-notes');
  });

  it('moves with arrow keys and skips disabled tabs', async () => {
    render(<Demo />);
    screen.getByRole('tab', { name: /Activity/ }).focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Tasks' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Tasks' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: /Activity/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Tasks' })).toHaveFocus();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Demo />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
