import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DropZone } from './DropZone';
import { axeViolations } from '../../test/axe';

const file = (name: string, size: number, type = 'application/pdf') => {
  const f = new File(['x'], name, { type });
  Object.defineProperty(f, 'size', { value: size });
  return f;
};

describe('DropZone', () => {
  it('passes dropped files that fit the rules', () => {
    const onFiles = vi.fn();
    const { container } = render(<DropZone onFiles={onFiles} accept=".pdf" maxSize={25 * 1024 * 1024} hint="PDF up to 25 MB" />);
    const zone = container.firstElementChild as HTMLElement;
    fireEvent.dragEnter(zone, { dataTransfer: { items: [{}, {}] } });
    expect(zone).toHaveAttribute('data-state', 'drag-over');
    expect(screen.getByText('Drop to add 2 files')).toBeInTheDocument();
    fireEvent.drop(zone, { dataTransfer: { files: [file('a.pdf', 1000)] } });
    expect(onFiles).toHaveBeenCalledWith([expect.objectContaining({ name: 'a.pdf' })]);
    expect(zone).toHaveAttribute('data-state', 'default');
  });

  it('names a file that is too big and the limit', () => {
    const onReject = vi.fn();
    const { container } = render(<DropZone onReject={onReject} maxSize={25 * 1024 * 1024} />);
    const zone = container.firstElementChild as HTMLElement;
    fireEvent.drop(zone, { dataTransfer: { files: [file('Logo_final.png', 31 * 1024 * 1024, 'image/png')] } });
    expect(zone).toHaveAttribute('data-state', 'error');
    expect(screen.getByText('Logo_final.png is 31 MB. The limit is 25 MB.')).toBeInTheDocument();
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: 'size' })]);
  });

  it('opens the file picker from browse', async () => {
    const onFiles = vi.fn();
    const { container } = render(<DropZone onFiles={onFiles} />);
    await userEvent.click(screen.getByRole('button', { name: 'browse' }));
    const input = container.querySelector('input[type=file]') as HTMLInputElement;
    await userEvent.upload(input, file('b.pdf', 10));
    expect(onFiles).toHaveBeenCalledOnce();
  });

  it('says why when disabled and ignores drops', () => {
    const onFiles = vi.fn();
    const { container } = render(<DropZone disabled disabledReason="Uploads are off in this chat" onFiles={onFiles} />);
    const zone = container.firstElementChild as HTMLElement;
    expect(screen.getByText('Uploads are off in this chat')).toBeInTheDocument();
    fireEvent.drop(zone, { dataTransfer: { files: [file('a.pdf', 1)] } });
    expect(onFiles).not.toHaveBeenCalled();
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <DropZone hint="PDF up to 25 MB" />
        <DropZone error="Too big" />
        <DropZone disabled />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
