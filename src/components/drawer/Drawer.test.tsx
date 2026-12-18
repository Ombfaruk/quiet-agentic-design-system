import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from './Drawer';
import { Button } from '../button/Button';
import { axeViolations } from '../../test/axe';

describe('Drawer', () => {
  it('opens from the trigger with title and meta, and closes', async () => {
    render(
      <Drawer trigger={<Button>Open</Button>} title="Acme Corp renewal" meta="Closes Jan 31" footerActions={<Button size="sm">Open record</Button>}>
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dlg = screen.getByRole('dialog', { name: 'Acme Corp renewal' });
    expect(dlg).toHaveAccessibleDescription('Closes Jan 31');
    expect(dlg.className).toContain('w-drawer-width-md');
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('uses the large width', () => {
    render(<Drawer defaultOpen size="lg" title="Lead">Body</Drawer>);
    expect(screen.getByRole('dialog').className).toContain('w-drawer-width-lg');
  });

  it('has no axe violations', async () => {
    render(<Drawer defaultOpen title="Lead" meta="Maya">Body</Drawer>);
    expect(await axeViolations(document.body)).toEqual([]);
  });
});
