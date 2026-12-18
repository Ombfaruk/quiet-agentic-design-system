import { render, screen } from '@testing-library/react';
import { UserMessage } from './UserMessage';
import { FileRow } from '../file-row/FileRow';
import { axeViolations } from '../../test/axe';

describe('UserMessage', () => {
  it('shows the text with a hidden author label and attachments', () => {
    render(<UserMessage attachments={<FileRow layout="chip" name="q4.pdf" meta="2 MB" />}>Which renewals are at risk?</UserMessage>);
    expect(screen.getByText('Which renewals are at risk?')).toBeInTheDocument();
    expect(screen.getByText('You:')).toHaveClass('sr-only');
    expect(screen.getByText('q4.pdf')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<UserMessage>Hello</UserMessage>);
    expect(await axeViolations(container)).toEqual([]);
  });
});
