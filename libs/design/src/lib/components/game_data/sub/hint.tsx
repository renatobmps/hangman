import { PropsWithChildren } from 'react';

export const _Hint = ({ children }: PropsWithChildren) => {
  return (
    <p className="font-title">
      Dica: <strong>{children}</strong>
    </p>
  );
};
