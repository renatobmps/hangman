import GameWrap from './Style/GameWrap';
import { Home } from '@design';

export default function GameRankingLoading() {
  return (
    <GameWrap flexDirection="column">
      <Home.Loading width="100%" />
      <Home.Loading width="100%" />
      <Home.Loading width="100%" />
      <Home.Loading width="100%" />
      <Home.Loading width="100%" />
      <Home.Loading width="100%" />
    </GameWrap>
  );
}
