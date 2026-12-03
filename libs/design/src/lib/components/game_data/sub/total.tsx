import { PropsWithChildren } from 'react';

export const _Total = ({ children }: PropsWithChildren) => {
  return (
    <p className="font-paragraph tracking-widest">
      Total: <strong className="text-blue-700 font-bold">{children}</strong>
    </p>
  );
};
