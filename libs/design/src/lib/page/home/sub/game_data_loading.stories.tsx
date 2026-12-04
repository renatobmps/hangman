import type { Meta, StoryObj } from '@storybook/react-vite';
import { Home } from '..';

const meta = {
  component: Home.GameDataLoading,
} satisfies Meta<typeof Home.GameDataLoading>;
export default meta;

type Story = StoryObj<typeof Home.GameDataLoading>;

export const Default = {
  args: {},
} satisfies Story;
