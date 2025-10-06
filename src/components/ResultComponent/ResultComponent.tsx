import { formatRound } from '../../utils/formatRound';
import type { Match } from '../../types/types';
import { maxRounds } from '../../utils/maxRounds';
import { remainingMatches } from '../../utils/remainingMatches';

interface ResultComponentProps {
  matches: Match[];
  n: number;
}

export const ResultComponent = ({ matches, n }: ResultComponentProps) => {
  return (
    <>
      <h2>Result:</h2>
      {matches.map((match, index) => (
        <p key={index}>{formatRound(match)}</p>
      ))}
      <p>Max rounds: {maxRounds(n)}</p>
      <p>{remainingMatches()}</p>
    </>
  );
};
