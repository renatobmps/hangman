import { _GameDataLoading } from './sub/game_data_loading';
import { _Title } from './sub/title';

export const Home = {
  Title: _Title,
  GameDataLoading: _GameDataLoading,
} as const;
