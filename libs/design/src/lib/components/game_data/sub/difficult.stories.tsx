import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';

const meta = {
  component: GameData.Difficult,
} satisfies Meta<typeof GameData.Difficult>;
export default meta;

type Story = StoryObj<typeof GameData.Difficult>;

/** | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | */
/** |             ^              ^               | */

export const New = {
  args: {
    difficult: undefined,
  },
} satisfies Story;

export const VeryEasy = {
  args: {
    difficult: 0 * 20 + 10,
  },
} satisfies Story;

export const Easy = {
  args: {
    difficult: 1 * 20 + 10,
  },
} satisfies Story;

export const Medium = {
  args: {
    difficult: 2 * 20 + 10,
  },
} satisfies Story;

export const Hard = {
  args: {
    difficult: 3 * 20 + 10,
  },
} satisfies Story;

export const VeryHard = {
  args: {
    difficult: 4 * 20 + 10,
  },
} satisfies Story;
