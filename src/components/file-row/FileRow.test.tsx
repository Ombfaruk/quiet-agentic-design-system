import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileRow } from './FileRow';
import { IconButton } from '../icon-button/IconButton';
import { axeViolations } from '../../test/axe';

describe('FileRow', () => {
  it('shows name, meta and the type from the extension', () => {
    render(<FileRow name="Brightline_MSA_v3.pdf" meta="2.4 MB · Oct 30" />);
    expect(screen.getByText('Brightline_MSA_v3.pdf')).toBeInTheDocument();
    expect(screen.getByText('PDF')).toHaveClass('bg-status-critical-subtle');
  });

  it('shows progress while uploading', () => {
    render(<FileRow name="plan.xlsx" meta="1 MB" state="uploading" progress={40} />);
    expect(screen.getByRole('progressbar', { name: 'Uploading plan.xlsx' })).toHaveAttribute('aria-valuenow', '40');
  });

  it('offers retry when failed', async () => {
    const onRetry = vi.fn();
    render(<FileRow name="plan.xlsx" meta="Upload failed" state="failed" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <FileRow name="a.pdf" meta="2 MB" actions={<IconButton icon="download" label="Download a.pdf" variant="ghost" size="xs" />} />
        <FileRow name="b.png" meta="1 MB" layout="chip" state="uploading" progress={30} />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
