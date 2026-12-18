import { render, screen } from '@testing-library/react';
import { Tab } from './Tab';
import { axeViolations } from '../../test/axe';

describe('Tab', () => {
  it('is a tab with label and count', () => {
    render(<div role="tablist" aria-label="Sections"><Tab label="Activity" count={24} selected /></div>);
    const tab = screen.getByRole('tab', { name: /Activity/ });
    expect(tab).toHaveAttribute('aria-selected', 'true');
    expect(tab).toHaveAttribute('tabindex', '0');
    expect(tab).toHaveTextContent('24');
  });

  it('is out of the tab order when not selected', () => {
    render(<div role="tablist" aria-label="Sections"><Tab label="Notes" look="pill" /></div>);
    expect(screen.getByRole('tab')).toHaveAttribute('tabindex', '-1');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div role="tablist" aria-label="Sections">
        <Tab label="Activity" selected />
        <Tab label="Notes" icon="edit" />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
