import type { ValidationResult } from '../types/types';
import { maxRounds } from '../utils/maxRounds';

export const validateFormInput = (n: number, d: number): ValidationResult => {
  if (n % 2 !== 0) {
    return {
      isValid: false,
      errorMsg: 'Number of players must be even!',
    };
  }

  if (d < 1) {
    return {
      isValid: false,
      errorMsg: 'Round must be at least 1',
    };
  }

  if (d > n - 1) {
    return {
      isValid: false,
      errorMsg: 'Tournament Rounds must be less than number of players',
    };
  }

  // if (n > maxPlayers) {
  //   return {
  //     isValid: false,
  //     errorMsg: `Maximum ${maxPlayers} players allowed`,
  //   };
  // }

  return { isValid: true };
};

export const validatePlayerInput = (
  playerIndex: number,
  n: number
): ValidationResult => {
  if (playerIndex < 0) {
    return {
      isValid: false,
      errorMsg: 'Player index cannot be negative',
    };
  }
  if (playerIndex >= n) {
    return {
      isValid: false,
      errorMsg: `Player index (${playerIndex}) must be less than number of players (${n})`,
    };
  }

  return { isValid: true };
};

export const validateRoundInput = (
  round: number,
  n: number
): ValidationResult => {
  if (round < 1) {
    return {
      isValid: false,
      errorMsg: 'Round must be at least 1',
    };
  }

  const maxRoundsForN = maxRounds(n);
  if (round > maxRoundsForN) {
    return {
      isValid: false,
      errorMsg: `Round (${round}) cannot be greater than max rounds (${maxRoundsForN})`,
    };
  }
  return { isValid: true };
};

export const validateRoundsPlayed = (
  roundsPlayed: number,
  n: number
): ValidationResult => {
  if (roundsPlayed < 0) {
    return {
      isValid: false,
      errorMsg: 'Rounds played cannot be negative',
    };
  }

  const maxPossibleRounds = maxRounds(n);
  if (roundsPlayed > maxPossibleRounds) {
    return {
      isValid: false,
      errorMsg: `Rounds played (${roundsPlayed}) cannot exceed maximum possible rounds (${maxPossibleRounds})`,
    };
  }

  return { isValid: true };
};

export const validateFullForm = (
  n: number,
  d: number,
  playerIndex: number,
  whatRound: number,
  roundsPlayed: number
): ValidationResult => {
  const formValidation = validateFormInput(n, d);
  if (!formValidation.isValid) return formValidation;

  const playerValidation = validatePlayerInput(playerIndex, n);
  if (!playerValidation.isValid) return playerValidation;

  const roundValidation = validateRoundInput(whatRound, n);
  if (!roundValidation.isValid) return roundValidation;

  const roundsPlayedValidation = validateRoundsPlayed(roundsPlayed, n);
  if (!roundsPlayedValidation.isValid) return roundsPlayedValidation;

  return { isValid: true };
};
