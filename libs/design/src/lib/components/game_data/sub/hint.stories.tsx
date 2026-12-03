import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Hint,
} satisfies Meta<typeof GameData.Hint>;
export default meta;

type Story = StoryObj<typeof GameData.Hint>;

export const Default = {
  args: {
    children: 'Objeto',
  },
} satisfies Story;
