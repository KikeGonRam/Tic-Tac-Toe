import type { Board, GameState, Player } from '@/types/game';
import {
  applyMove, checkWinner, decideSeries, getInitialGameState,
  normalizeBoard, restartSeries, seatPlayer2, startNextRound,
} from '@/utils/gameLogic';

const _ = null;
const playing = (extra: Partial<GameState> = {}): GameState => ({ ...getInitialGameState(), phase: 'playing', ...extra });

describe('jugadas', () => {
  test('coloca el símbolo del jugador y pasa el turno', () => {
    const next = applyMove(playing(), 4, 'player1');
    expect(next?.board[4]).toBe('O');
    expect(next?.currentTurn).toBe('player2');
  });

  test.each<[string, GameState, number, Player]>([
    ['fuera de turno', playing(), 0, 'player2'],
    ['casilla ocupada', playing({ board: ['X', _, _, _, _, _, _, _, _] }), 0, 'player1'],
    ['fuera del tablero', playing(), 9, 'player1'],
    ['ronda terminada', playing({ phase: 'round_over' }), 0, 'player1'],
  ])('rechaza: %s', (_name, state, index, player) => {
    expect(applyMove(state, index, player)).toBeNull();
  });

  test('ganar la ronda suma un punto una sola vez', () => {
    const board: Board = ['O', 'O', _, 'X', 'X', _, _, _, _];
    const next = applyMove(playing({ board }), 2, 'player1');
    expect(next).toMatchObject({ phase: 'round_over', roundWinner: 'player1', scores: { player1: 1, player2: 0 } });
    expect(checkWinner(next!.board).combo).toEqual([0, 1, 2]);
  });

  test('tablero lleno sin línea es empate', () => {
    const board: Board = ['O', 'X', 'O', 'O', 'X', 'X', 'X', 'O', _];
    expect(applyMove(playing({ board }), 8, 'player1')).toMatchObject({ phase: 'round_over', roundWinner: 'draw' });
  });
});

describe('final de la serie', () => {
  test('termina al llegar a tres victorias', () => {
    expect(decideSeries({ player1: 3, player2: 0 }, 3, 'player1')).toEqual({ over: true, winner: 'player1' });
    expect(decideSeries({ player1: 2, player2: 0 }, 3, 'player1').over).toBe(false);
  });

  test('en la ronda 5 gana quien tiene más puntos, aunque pierda la última', () => {
    // Antes el punto de la última ronda contaba dos veces y ganaba player1 con 1-2.
    const board: Board = ['O', 'O', _, 'X', 'X', _, _, _, _];
    const next = applyMove(playing({ board, round: 5, scores: { player1: 0, player2: 2 } }), 2, 'player1');
    expect(next).toMatchObject({ phase: 'game_over', gameWinner: 'player2', scores: { player1: 1, player2: 2 } });
  });

  test('con 2-2 decide la última ronda', () => {
    expect(decideSeries({ player1: 2, player2: 2 }, 5, 'player2').winner).toBe('player2');
  });

  test('con puntos iguales y última ronda empatada no gana nadie', () => {
    // Antes se daba la victoria a player2.
    expect(decideSeries({ player1: 2, player2: 2 }, 5, 'draw')).toEqual({ over: true, winner: null });
  });
});

describe('cambios de fase', () => {
  test('la ronda solo avanza una vez aunque se pida dos', () => {
    const next = startNextRound(playing({ phase: 'round_over' }));
    expect(next).toMatchObject({ round: 2, phase: 'playing', currentTurn: 'player1' });
    expect(startNextRound(next!)).toBeNull();
  });

  test('reiniciar conserva a los jugadores y borra el marcador', () => {
    const players = { player1: 'a', player2: 'b' };
    const state = playing({ phase: 'game_over', players, scores: { player1: 3, player2: 1 } });
    expect(restartSeries(state)).toMatchObject({ players, round: 1, scores: { player1: 0, player2: 0 } });
    expect(restartSeries(playing())).toBeNull();
  });

  test('una sala solo admite un segundo jugador', () => {
    const seated = seatPlayer2(getInitialGameState(), 'b');
    expect(seated).toMatchObject({ phase: 'playing', players: { player2: 'b' } });
    expect(seatPlayer2(seated!, 'c')).toBeNull();
  });
});

test('normalizeBoard acepta lista corta, objeto y vacío, y descarta valores raros', () => {
  expect(normalizeBoard(['O'])).toEqual(['O', _, _, _, _, _, _, _, _]);
  expect(normalizeBoard({ 8: 'X', 12: 'X', 3: 'Z' })).toEqual([_, _, _, _, _, _, _, _, 'X']);
  expect(normalizeBoard(undefined)).toEqual(Array(9).fill(null));
});
