import { PropsWithChildren } from 'react';

export const _Root = ({ children }: PropsWithChildren) => {
  return (
    <div className="items-center flex flex-1 flex-col flex-wrap gap-4 justify-center overflow-hidden tracking-widest">
      {children}
    </div>
  );
};
