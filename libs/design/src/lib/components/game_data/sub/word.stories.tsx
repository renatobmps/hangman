import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Word,
} satisfies Meta<typeof GameData.Word>;
export default meta;

type Story = StoryObj<typeof GameData.Word>;

export const Word = {
  args: {
    children: 'Spotify',
  },
} satisfies Story;

export const WordPartial = {
  args: {
    children: '__o____',
  },
} satisfies Story;

export const WordEmpty = {
  args: {
    children: '____ __ _______',
  },
} satisfies Story;
