import GameWrap from './Style/GameWrap';
import { AppLayout } from '@design';

export default function GameRankingLoading() {
  return (
    <GameWrap flexDirection="column">
      <AppLayout.Loading width="100%" />
      <AppLayout.Loading width="100%" />
      <AppLayout.Loading width="100%" />
      <AppLayout.Loading width="100%" />
      <AppLayout.Loading width="100%" />
      <AppLayout.Loading width="100%" />
    </GameWrap>
  );
}
