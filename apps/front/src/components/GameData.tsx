import { Home, GameData } from '@design';
import { IGameDataProps } from '../adapters/interfaces';
import GameDataDifficult from './GameDataDifficult';
import GameDataHint from './GameDataHint';
import GameDataPoints from './GameDataPoints';
import GameDataWord from './GameDataWord';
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
          <GameDataWord gameData={props.gameData} />
          <GameDataPoints gameData={props.gameData} />
          <GameDataHint gameData={props.gameData} />
          <GameDataDifficult gameData={props.gameData} />
          <GameDataWrongs gameData={props.gameData} />
        </>
      )}
    </FlexColumn>
  );
}
