import { useState } from 'react';
import './FormComponent.scss';
import data from '../../data/participantsList.json';
import { validateFullForm } from '../../validation/formValidation';
import { roundRobin } from '../../utils/roundRobin';
import { ResultComponent } from '../ResultComponent/ResultComponent';
import type { Match } from '../../types/types';

const FormComponent = () => {
  const [players, setPlayers] = useState<string>('');
  const [rounds, setRounds] = useState<string>('');
  const [currentRound, setCurrentRound] = useState<Match[]>([]);
  const [roundsPlayed, setRoundsPlayed] = useState<string>('');
  const [playerIndex, setPlayerIndex] = useState<string>('');
  const [whatRound, setWhatRound] = useState<string>('');
  const [showResults, setShowResults] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const n = Number(players);
    const d = Number(rounds);
    const pIndex = Number(playerIndex);
    const wRond = Number(whatRound);

    const validation = validateFullForm(
      n,
      d,
      pIndex,
      wRond,
      Number(roundsPlayed)
    );

    if (!validation.isValid) {
      setValidationErrors([validation.errorMsg || 'Validation error']);
      setShowResults(false);
      return;
    }

    setValidationErrors([]);

    if (n <= data.length) {
      const round = roundRobin(n, d, data);
      setCurrentRound(round.matches);
    } else {
      setCurrentRound([]);
    }

    setShowResults(true);
  }

  return (
    <>
      <div className="container">
        <div className="form-wrapper">
          <h2>Fill in the form</h2>

          <form id="input-form" className="input-form" onSubmit={handleSubmit}>
            <fieldset className="tournament-setup">
              <legend>Tournament Setup</legend>

              <div className="input-group">
                <label htmlFor="playerInput">Total Number of Players*</label>
                <input
                  type="number"
                  id="playerInput"
                  data-testid="players-input"
                  value={players}
                  onChange={e => setPlayers(e.target.value)}
                  required
                />
                <small className="help-text">Must be an even number</small>
              </div>

              <div className="input-group">
                <label htmlFor="roundsInput">Which Round to Display*</label>
                <input
                  type="number"
                  id="roundsInput"
                  data-testid="rounds-input"
                  value={rounds}
                  onChange={e => setRounds(e.target.value)}
                  required
                />
                <small className="help-text">Round to show matches for</small>
              </div>

              <div className="input-group">
                <label htmlFor="roundsInput">Rounds Already Completed*</label>
                <input
                  type="number"
                  id="roundsPlayed"
                  data-testid="rounds-played"
                  value={roundsPlayed}
                  onChange={e => setRoundsPlayed(e.target.value)}
                  required
                />
                <small className="help-text">
                  Number of rounds that have already been completed
                </small>
              </div>
            </fieldset>

            <fieldset className="opponent-finder">
              <legend>Find Your Opponent</legend>
              <p>
                Enter a player's position and round number to find their
                opponent
              </p>

              <div className="input-group">
                <label htmlFor="playerIndex">
                  Player positions start from 0:
                </label>
                <input
                  type="number"
                  id="playerIndex"
                  data-testid="player-index"
                  value={playerIndex}
                  onChange={e => setPlayerIndex(e.target.value)}
                  required
                />
                <small className="help-text">
                  Player positions start from 0
                </small>
              </div>

              <div className="input-group">
                <label htmlFor="whatWound">Round number:</label>
                <input
                  type="number"
                  id="whatRound"
                  data-testid="what-round"
                  value={whatRound}
                  onChange={e => setWhatRound(e.target.value)}
                  required
                />
                <small className="help-text">
                  Which round to check for opponent
                </small>
              </div>
            </fieldset>

            {validationErrors.length > 0 && (
              <div className="validation-errors">
                {validationErrors.map((error, index) => (
                  <p key={index}>{error}</p>
                ))}
              </div>
            )}
            <button type="submit">Calculate Tournament Results</button>
          </form>
        </div>

        <div className="result-wrapper">
          <h2>Result</h2>
          {showResults && (
            <ResultComponent
              matches={currentRound}
              n={Number(players)}
              D={Number(roundsPlayed)}
              i={Number(playerIndex)}
              d={Number(whatRound)}
              showMatches={Number(players) <= data.length}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default FormComponent;
