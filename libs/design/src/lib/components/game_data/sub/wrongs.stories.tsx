import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Wrong,
} satisfies Meta<typeof GameData.Wrong>;
export default meta;

type Story = StoryObj<typeof GameData.Wrong>;

export const Default = {
  args: {
    triedLetters: ['a', 'e', 'j', 'l', 'n', 's', 'w'],
    word: '_ele__ne',
  },
} satisfies Story;
