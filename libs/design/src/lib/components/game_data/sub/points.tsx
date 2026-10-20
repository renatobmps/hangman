type Points = {
  lives: number;
};

export const _Points = ({ lives }: Points) => {
  return (
    <p className="font-title tracking-widest">
      Tentativas: <strong className="text-red-500 font-bold">{lives}</strong>
    </p>
  );
};
