import FlexColumn from './Style/FlexColumn';
import { Home } from '@design';

export default function GameDataLoading() {
  return (
    <FlexColumn alignItems="center" justifyContent="center" flex="1">
      <>
        <Home.Loading width="108.31px" height="24px" />
        <Home.Loading width="254.72px" height="52.79px" />
        <Home.Loading width="141.41px" height="24px" />
        <Home.Loading width="169.03px" height="24px" />
        <Home.Loading width="203.72px" height="24px" />
      </>
    </FlexColumn>
  );
}
