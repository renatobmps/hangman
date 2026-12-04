import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Points,
} satisfies Meta<typeof GameData.Points>;
export default meta;

type Story = StoryObj<typeof GameData.Points>;

export const Default = {
  args: {
    children: 6,
  },
} satisfies Story;
