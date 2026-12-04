import { Home, GameData } from '@design';

type GameData = {
  gameData: {
    lives: number;
    word: string;
    hint: string;
    difficult: number;
    triedLetters: string[];
    performance: {
      game: {
        won: {
          total: number;
        };
      };
    };
  };
  isLoading: false;
};

export default function OldGameData(props: { isLoading: true } | GameData) {
  if (props.isLoading === true) {
    return <Home.GameDataLoading />;
  }

  return <Home.GameData {...props.gameData} />;
}
