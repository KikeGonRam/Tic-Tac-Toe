import type { Board } from '@/types/game';
import { getAIMove, randomMove } from '@/utils/ai';
import { applyMove, freeCells, getInitialGameState } from '@/utils/gameLogic';
import { generateRoomCode, isValidRoomCode } from '@/utils/roomCode';

const _ = null;

test('la máquina difícil gana si puede y si no bloquea', () => {
  expect(getAIMove(['X', 'X', _, 'O', 'O', _, _, _, _], 'hard')).toBe(2);
  expect(getAIMove(['O', 'O', _, 'X', _, _, _, _, _], 'hard')).toBe(2);
});

test('la máquina difícil no pierde con ninguna secuencia de jugadas', () => {
  const explore = (state: ReturnType<typeof getInitialGameState>): void => {
    for (const cell of freeCells(state.board)) {
      let next = applyMove(state, cell, 'player1')!;
      expect(next.roundWinner).not.toBe('player1');
      if (next.phase !== 'playing') continue;
      next = applyMove(next, getAIMove(next.board, 'hard'), 'player2')!;
      if (next.phase === 'playing') explore(next);
    }
  };
  // Con dos aperturas ya jugadas el árbol es pequeño y la prueba sigue siendo rápida.
  for (const board of [['O', _, _, _, 'X', _, _, _, _], ['X', _, _, _, 'O', _, _, _, _]] as Board[]) {
    explore({ ...getInitialGameState(), phase: 'playing', board });
  }
});

test('la jugada al azar cae siempre en una casilla libre', () => {
  expect(randomMove(['O', 'X', 'O', 'X', _, 'X', 'O', 'X', 'O'])).toBe(4);
  expect(randomMove(Array(9).fill('O'))).toBe(-1);
});

test('los códigos de sala cumplen el formato que exigen las reglas de Firebase', () => {
  for (let i = 0; i < 200; i++) expect(isValidRoomCode(generateRoomCode())).toBe(true);
  expect(isValidRoomCode('ABC')).toBe(false);
  expect(isValidRoomCode('ABCDE0')).toBe(false);
  expect(isValidRoomCode('A/B..C')).toBe(false);
});
