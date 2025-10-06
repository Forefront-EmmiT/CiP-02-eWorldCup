import { maxRounds } from './maxRounds';

export function remainingMatches() {
  const n = 10;
  const D = 3;

  const totalRounds = maxRounds(n);

  const roundsLeft = totalRounds - D;

  const matchesLeft = roundsLeft * (n / 2);

  return matchesLeft;
}
