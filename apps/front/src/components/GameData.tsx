import { Home, GameData } from '@design';
import { IGameDataProps } from '../adapters/interfaces';
import GameDataDifficult from './GameDataDifficult';
import GameDataHint from './GameDataHint';
import GameDataPoints from './GameDataPoints';
import GameDataWrongs from './GameDataWrongs';
import FlexColumn from './Style/FlexColumn';

export default function OldGameData(props: IGameDataProps) {
  return (
    <FlexColumn alignItems="center" justifyContent="center" flex="1">
      {props.isLoading ? (
        <Home.GameDataLoading />
      ) : (
        <>
          <GameData.Total total={props.gameData.performance.game.won.total} />
          <GameData.Word word={props.gameData.word} />
          <GameDataPoints gameData={props.gameData} />
          <GameDataHint gameData={props.gameData} />
          <GameDataDifficult gameData={props.gameData} />
          <GameDataWrongs gameData={props.gameData} />
        </>
      )}
    </FlexColumn>
  );
}
