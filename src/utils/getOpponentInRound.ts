import data from '../data/participantsList.json';

export function getOpponentInRounds() {
  const n = 10;
  const i = 4;
  const d = 2;

  const players = data;

  const firstPlayer = players[i].name;
  const secondPlayer = players[((d + n - i) % (n - 1)) + 1];

  console.log(firstPlayer);
  console.log(secondPlayer);

  return `In - round ${d} - player ${firstPlayer} vs. ${secondPlayer.name}`;
}
