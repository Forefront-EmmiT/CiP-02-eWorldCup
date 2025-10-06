import { useState } from 'react';
import './FormComponent.scss';
import data from '../../data/participantsList.json';
import { validateFormInput } from '../../validation/formValidation';
import { roundRobin } from '../../utils/roundRobin';
import { ResultComponent } from '../ResultComponent/ResultComponent';
import type { Match } from '../../types/types';

const FormComponent = () => {
  const [players, setPlayers] = useState<string>('');
  const [rounds, setRounds] = useState<string>('');
  const [currentRound, setCurrentRound] = useState<Match[]>([]);
  const [roundsPlayed, setRoundsPlayed] = useState<string>('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const n = Number(players);
    const d = Number(rounds);

    const validation = validateFormInput(n, d, data.length);

    if (validation.isValid) {
      const round = roundRobin(n, d, data);
      setCurrentRound(round.matches);
    } else {
      console.log(validation.errorMsg);
    }
  }

  return (
    <>
      <form id="input-form" className="input-form" onSubmit={handleSubmit}>
        <label htmlFor="playerInput">Players (must be even number)*</label>
        <input
          type="number"
          id="playerInput"
          data-testid="players-input"
          value={players}
          onChange={e => setPlayers(e.target.value)}
          required
        />
        <label htmlFor="roundsInput">
          Tournament Rounds (must be at least 1 and lesser than players)*
        </label>
        <input
          type="number"
          id="roundsInput"
          data-testid="rounds-input"
          value={rounds}
          onChange={e => setRounds(e.target.value)}
          required
        />
        <label htmlFor="roundsInput">Rounds played*</label>
        <input
          type="number"
          id="roundsPlayed"
          data-testid="rounds-played"
          value={roundsPlayed}
          onChange={e => setRoundsPlayed(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>

      {currentRound.length > 0 && (
        <ResultComponent matches={currentRound} n={Number(players)} D={Number(roundsPlayed)}/>
      )}
    </>
  );
};

export default FormComponent;
