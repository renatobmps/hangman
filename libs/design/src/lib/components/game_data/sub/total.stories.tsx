import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Total,
} satisfies Meta<typeof GameData.Total>;
export default meta;

type Story = StoryObj<typeof GameData.Total>;

export const WordLoading = {
  args: {
    children: 402,
  },
} satisfies Story;
