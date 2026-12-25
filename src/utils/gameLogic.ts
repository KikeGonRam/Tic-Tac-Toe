// Reglas del juego, sin React ni Firebase. Las usan por igual el modo solo y el multijugador.

import type { Board, CellValue, GameState, Player } from '@/types/game';

export const MAX_ROUNDS = 5;
export const WINS_NEEDED = 3;

export const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
  [0, 4, 8], [2, 4, 6],             // diagonales
];

const emptyBoard = (): Board => Array(9).fill(null);

export function checkWinner(board: Board): { winner: CellValue; combo: number[] | null } {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], combo };
    }
  }
  return { winner: null, combo: null };
}

export function isBoardFull(board: Board): boolean {
  return board.every(cell => cell !== null);
}

export function freeCells(board: Board): number[] {
  return board.flatMap((cell, i) => (cell === null ? [i] : []));
}

export function getInitialGameState(): GameState {
  return {
    board: emptyBoard(),
    currentTurn: 'player1',
    scores: { player1: 0, player2: 0 },
    round: 1,
    phase: 'waiting',
    roundWinner: null,
    gameWinner: null,
    players: { player1: null, player2: null },
  };
}

/** Firebase no guarda los null y puede devolver el tablero como objeto o como lista corta. */
export function normalizeBoard(raw: unknown): Board {
  const board = emptyBoard();
  if (!raw || typeof raw !== 'object') return board;
  Object.entries(raw).forEach(([key, value]) => {
    const idx = Number(key);
    if (Number.isInteger(idx) && idx >= 0 && idx < 9 && (value === 'O' || value === 'X')) board[idx] = value;
  });
  return board;
}

/**
 * Decide si la serie terminó tras una ronda. `scores` ya incluye el punto de esa ronda.
 * Con empate a puntos en la última ronda gana quien la ganó; si también fue empate, no hay ganador.
 */
export function decideSeries(
  scores: Record<Player, number>,
  round: number,
  roundWinner: Player | 'draw',
): { over: boolean; winner: Player | null } {
  if (scores.player1 >= WINS_NEEDED) return { over: true, winner: 'player1' };
  if (scores.player2 >= WINS_NEEDED) return { over: true, winner: 'player2' };
  if (round < MAX_ROUNDS) return { over: false, winner: null };
  if (scores.player1 > scores.player2) return { over: true, winner: 'player1' };
  if (scores.player2 > scores.player1) return { over: true, winner: 'player2' };
  return { over: true, winner: roundWinner === 'draw' ? null : roundWinner };
}

// Las funciones siguientes devuelven el estado nuevo, o null si la acción no está permitida.

export function applyMove(state: GameState, index: number, player: Player): GameState | null {
  if (state.phase !== 'playing' || state.currentTurn !== player) return null;
  if (state.board[index] !== null) return null; // ocupada o fuera del tablero

  const board = [...state.board];
  board[index] = player === 'player1' ? 'O' : 'X';
  const next: GameState = {
    ...state,
    board,
    currentTurn: player === 'player1' ? 'player2' : 'player1',
  };

  const { winner } = checkWinner(board);
  if (!winner && !isBoardFull(board)) return next;

  const roundWinner = winner ? player : 'draw';
  const scores = { ...state.scores };
  if (winner) scores[player]++;
  const series = decideSeries(scores, state.round, roundWinner);
  return {
    ...next,
    scores,
    roundWinner,
    gameWinner: series.winner,
    phase: series.over ? 'game_over' : 'round_over',
  };
}

export function startNextRound(state: GameState): GameState | null {
  if (state.phase !== 'round_over') return null;
  return {
    ...state,
    board: emptyBoard(),
    currentTurn: 'player1',
    round: state.round + 1,
    phase: 'playing',
    roundWinner: null,
    gameWinner: null,
  };
}

export function restartSeries(state: GameState): GameState | null {
  if (state.phase !== 'game_over') return null;
  return { ...getInitialGameState(), phase: 'playing', players: state.players };
}

export function seatPlayer2(state: GameState, playerId: string): GameState | null {
  if (state.phase !== 'waiting' || state.players.player2) return null;
  return { ...state, phase: 'playing', players: { ...state.players, player2: playerId } };
}
