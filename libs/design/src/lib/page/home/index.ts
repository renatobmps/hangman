import { _GameData } from './sub/game_data';
import { _GameDataLoading } from './sub/game_data_loading';
import { _Title } from './sub/title';

export const Home = {
  Title: _Title,
  GameDataLoading: _GameDataLoading,
  GameData: _GameData,
} as const;
