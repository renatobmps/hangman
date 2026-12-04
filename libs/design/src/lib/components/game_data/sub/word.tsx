import { PropsWithChildren } from 'react';

export const _Word = ({ children }: PropsWithChildren) => {
  return (
    <p className="font-paragraph text-3xl tracking-widest leading-12 max-w-full overflow-auto pt-1 text-center uppercase select-none font-stretch-condensed">
      {children}
    </p>
  );
};
