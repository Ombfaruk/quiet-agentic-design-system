import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileRow } from './FileRow';
import { IconButton } from '../icon-button/IconButton';

const actions = (
  <>
    <IconButton icon="download" label="Download" variant="ghost" size="xs" />
    <IconButton icon="close" label="Remove" variant="ghost" size="xs" />
  </>
);

const meta = {
  title: 'Components/Data/File row',
  component: FileRow,
  args: { name: 'Brightline_MSA_v3.pdf', meta: '2.4 MB · Maya Kim · Oct 30', layout: 'row', state: 'done', progress: 68, actions },
  decorators: [(S) => <div className="max-w-overlay-width-md"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** one file, attached or uploading, with a type tile, name, meta and actions. Figma: File row.

**Use for:** row in file lists and record pages; chip inside a composer, comment or message.

**Never:** show a thumbnail and a type tile together; hide the error when an upload fails; put more than two icon actions on a row.

**Checks:** uploading sets aria-busy and shows a named progress bar. Failed shows the error in meta and a Retry button. Name icon actions with the file ("Download Brightline_MSA_v3.pdf") when there is more than one row.` } },
  },
} satisfies Meta<typeof FileRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <FileRow name="Brightline_MSA_v3.pdf" meta="2.4 MB · Maya Kim · Oct 30" actions={actions} />
      <FileRow name="Pipeline_Q4.xlsx" meta="840 KB" state="uploading" progress={68} actions={<IconButton icon="close" label="Cancel upload" variant="ghost" size="xs" />} />
      <FileRow name="Logo_final.png" meta="Upload failed. The file is over 25 MB." state="failed" onRetry={() => {}} />
    </div>
  ),
};

export const Chips: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      <FileRow layout="chip" name="Brightline_MSA_v3.pdf" meta="2.4 MB" actions={<IconButton icon="close" label="Remove" variant="ghost" size="xs" />} />
      <FileRow layout="chip" name="Notes.docx" meta="12 KB" state="uploading" progress={40} />
      <FileRow layout="chip" name="Photo.png" meta="Too large" state="failed" />
    </div>
  ),
};
