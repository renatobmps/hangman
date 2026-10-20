import type { Meta, StoryObj } from '@storybook/react-vite';
import { Home } from '..';

const meta = {
  component: Home.Loading,
} satisfies Meta<typeof Home.Loading>;
export default meta;

type Story = StoryObj<typeof Home.Loading>;

export const WordLoading = {
  args: {
    height: '2rem',
    width: '50%',
  },
} satisfies Story;
