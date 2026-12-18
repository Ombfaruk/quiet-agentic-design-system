import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './Pagination';
import { axeViolations } from '../../test/axe';

describe('Pagination', () => {
  it('shows the range and moves pages', async () => {
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageSize={50} total={1240} onPageChange={onPageChange} />);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toHaveTextContent('1–50 of 1,240');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('disables next on the last page', () => {
    render(<Pagination page={25} pageSize={50} total={1240} />);
    expect(screen.getByText('1,201–1,240 of 1,240')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  it('dots mark the current page and pick another', async () => {
    const onPageChange = vi.fn();
    render(<Pagination kind="dots" page={2} total={5} onPageChange={onPageChange} />);
    expect(screen.getAllByRole('button')).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'step');
    await userEvent.click(screen.getByRole('button', { name: 'Page 4' }));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <Pagination page={2} total={1240} />
        <Pagination kind="dots" page={1} total={4} label="Slides" />
      </div>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
