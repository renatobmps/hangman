type Difficult = {
  difficult?: number;
};

export function _Difficult({ difficult }: Difficult) {
  if (difficult === undefined || difficult < 0) {
    return <p className="font-title">Primeiro a jogar</p>;
  }

  const difficultMap = {
    veryEasy: { min: 20, tailwindColor: 'text-green-500', text: 'Muito Fácil' },
    easy: { min: 40, tailwindColor: 'text-green-700', text: 'Fácil' },
    medium: { min: 60, tailwindColor: 'text-yellow-600', text: 'Médio' },
    hard: { min: 80, tailwindColor: 'text-red-500', text: 'Difícil' },
    veryHard: {
      min: 100,
      tailwindColor: 'text-red-700',
      text: 'Muito Difícil',
    },
  } as const;

  const config = (Object.entries(difficultMap).find(([key, params]) => {
    return difficult <= params.min;
  }) ?? ['veryHard', difficultMap.veryHard])[1];

  return (
    <p className="font-title">
      Dificuldade:{' '}
      <strong className={`${config.tailwindColor} font-bold`}>
        {config.text}
      </strong>
    </p>
  );
}
