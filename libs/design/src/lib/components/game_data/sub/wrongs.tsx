type Wrong = {
  triedLetters: string[];
  word: string;
};

function removeAccents(word: string): string {
  return word.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export const _Wrong = ({ triedLetters, word }: Wrong) => {
  const letters = triedLetters
    .sort()
    .filter((letter: string) => !removeAccents(word).includes(letter))
    .map((letter: string) => letter)
    .join(' - ');

  return (
    <p className="bg-gray-500 font-title rounded-sm text-red-500 font-bold px-4 uppercase w-fit">
      {letters}
    </p>
  );
};
