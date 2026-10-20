import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppLayout } from '..';

const meta = {
  component: AppLayout.Loading,
} satisfies Meta<typeof AppLayout.Loading>;
export default meta;

type Story = StoryObj<typeof AppLayout.Loading>;

export const WordLoading = {
  args: {
    height: '2rem',
    width: '50%',
  },
} satisfies Story;
