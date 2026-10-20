type Total = {
  total: number;
};

export const _Total = ({ total }: Total) => {
  return (
    <p>
      Total: <strong className="text-blue-700 font-bold">{total}</strong>
    </p>
  );
};
