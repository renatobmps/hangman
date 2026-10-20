import { PropsWithChildren } from 'react';
import { AppLayout } from '../../../layout';

export const _GameDataLoading = ({ children }: PropsWithChildren) => {
  return (
    <>
      <AppLayout.Loading width="108.31px" height="24px" />
      <AppLayout.Loading width="254.72px" height="52.79px" />
      <AppLayout.Loading width="141.41px" height="24px" />
      <AppLayout.Loading width="169.03px" height="24px" />
      <AppLayout.Loading width="203.72px" height="24px" />
    </>
  );
};
