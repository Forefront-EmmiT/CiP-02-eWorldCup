import { formatRound } from '../../utils/formatRound';
import type { Match } from '../../types/types';
import { maxRounds } from '../../utils/maxRounds';
import { remainingMatches } from '../../utils/remainingMatches';
import { getOpponentInRounds } from '../../utils/getOpponentInRound';

interface ResultComponentProps {
  matches: Match[];
  n: number;
  D: number;
  i: number;
  d: number;
  showMatches: boolean;
}

export const ResultComponent = ({
  matches,
  n,
  D,
  i,
  d,
  showMatches,
}: ResultComponentProps) => {
  return (
    <>
      {showMatches && (
        <div>
          <h3>Tournament Matches</h3>
          <p>Matches for the selected round in your tournament:</p>
          <ul>
            {matches.map((match, index) => (
              <li key={index}>{formatRound(match)}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3>Tournament Statistics</h3>
        <div>
          <p>Maximum Rounds in Tournament:</p>
          <p>{maxRounds(n)}</p>
        </div>
        <div>
          <p>Remaining Matches:</p>
          <p>{remainingMatches(n, D)}</p>
        </div>
      </div>

      <div>
        <h3>Opponent Information</h3>
        <p>{getOpponentInRounds(n, i, d)}</p>
      </div>
    </>
  );
};
