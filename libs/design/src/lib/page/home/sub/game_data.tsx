import { GameData } from '../../../components';

type GameData = {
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

export const _GameData = ({
  difficult,
  hint,
  lives,
  performance,
  triedLetters,
  word,
}: GameData) => {
  return (
    <GameData.Root>
      <GameData.Total>{performance.game.won.total}</GameData.Total>
      <GameData.Word>{word}</GameData.Word>
      <GameData.Points>{lives}</GameData.Points>
      <GameData.Hint>{hint}</GameData.Hint>
      <GameData.Difficult difficult={difficult} />
      <GameData.Wrong triedLetters={triedLetters} word={word} />
    </GameData.Root>
  );
};
