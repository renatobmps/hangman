import { PropsWithChildren } from 'react';

export const _Points = ({ children }: PropsWithChildren) => {
  return (
    <p className="font-title tracking-widest">
      Tentativas: <strong className="text-red-500 font-bold">{children}</strong>
    </p>
  );
};
