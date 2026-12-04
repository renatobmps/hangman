import type { Meta, StoryObj } from '@storybook/react-vite';
import { Home } from '..';

const meta = {
  component: Home.GameData,
} satisfies Meta<typeof Home.GameData>;
export default meta;

type Story = StoryObj<typeof Home.GameData>;

export const Default = {
  args: {
    difficult: 30,
    hint: 'Objeto',
    lives: 4,
    performance: {
      game: {
        won: { total: 10 },
      },
    },
    triedLetters: ['a', 'j', 's'],
    word: '____a',
  },
} satisfies Story;
