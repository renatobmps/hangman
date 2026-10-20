import type { Meta, StoryObj } from '@storybook/react-vite';
import { GameData } from '..';
import { AppLayout } from '../../../layout';

const meta = {
  component: GameData.Root,
} satisfies Meta<typeof GameData.Root>;
export default meta;

type Story = StoryObj<typeof GameData.Root>;

export const Default = {
  args: {
    children: (
      <>
        <div
          style={{
            background: 'red',
            height: '2rem',
            width: '100%',
            display: 'block',
          }}
        />
        <div
          style={{
            background: 'blue',
            height: '3rem',
            width: '100%',
            display: 'block',
          }}
        />
        <div
          style={{
            background: 'green',
            height: '1rem',
            width: '100%',
            display: 'block',
          }}
        />
      </>
    ),
  },
} satisfies Story;

export const Home = {
  args: {
    children: (
      <>
        <GameData.Total total={404} />
        <GameData.Word word="_____ ______" />
        <GameData.Points lives={6} />
      </>
    ),
  },
} satisfies Story;

export const Loading = {
  args: {
    children: (
      <>
        <AppLayout.Loading width="108.31px" height="24px" />
        <AppLayout.Loading width="254.72px" height="52.79px" />
        <AppLayout.Loading width="141.41px" height="24px" />
        <AppLayout.Loading width="169.03px" height="24px" />
        <AppLayout.Loading width="203.72px" height="24px" />
      </>
    ),
  },
} satisfies Story;
