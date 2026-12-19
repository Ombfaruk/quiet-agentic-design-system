import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropZone } from './DropZone';

const meta = {
  title: 'Components/AI/Drop zone',
  component: DropZone,
  args: { accept: '.pdf,.docx,.xlsx,image/png', maxSize: 25 * 1024 * 1024, hint: 'PDF, DOCX, XLSX or PNG · up to 25 MB' },
  decorators: [(S) => <div className="max-w-overlay-width-sm"><S /></div>],
  parameters: {
    docs: { description: { component: `**What it is:** a dashed area to drop files on or browse for them, with the accepted types and size limit. It checks type and size and names any file it turns away. Figma: Drop zone. Drag a file over the Playground to see the drag-over state.

**Use for:** adding files to a chat, a record or a form; pair it with File row for the files once added.

**Never:** hide the limits until after a failed upload; say only "Upload failed" (name the file and the limit); leave it disabled without saying why; start an upload the person didn't choose.

**Checks:** browse is a real button that opens the file picker; the hint and error are in a polite live region; drag-over and error change the border and the words, not colour alone; disabled ignores drops and says why.` } },
  },
} satisfies Meta<typeof DropZone>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-12">
      <DropZone hint="PDF, DOCX, XLSX or PNG · up to 25 MB" />
      <DropZone error="Logo_final.png is 31 MB. The limit is 25 MB." />
      <DropZone disabled disabledReason="Uploads are off in this chat" hint="An admin turned off files for this workspace" />
    </div>
  ),
};
