import { CSSProperties, PropsWithChildren } from 'react';

type LoadingProps = PropsWithChildren & {
  height?: CSSProperties['height'];
  width?: CSSProperties['width'];
};

export const _Loading = ({
  children,
  height = '1.5rem',
  width = '10rem',
}: LoadingProps) => {
  return (
    <div
      aria-disabled
      style={{ height, width }}
      className="animate-skeleton rounded-md text-transparent block select-none cursor-progress"
    >
      {children}
    </div>
  );
};
