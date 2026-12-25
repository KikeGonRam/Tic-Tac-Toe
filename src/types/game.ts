export type Player = 'player1' | 'player2'; // player1 = O, player2 = X
export type CellValue = 'O' | 'X' | null;
export type Board = CellValue[];
export type GamePhase = 'waiting' | 'playing' | 'round_over' | 'game_over';
export type Difficulty = 'easy' | 'hard';

export interface GameState {
  board: Board;
  currentTurn: Player;
  scores: Record<Player, number>;
  round: number; // 1-5
  phase: GamePhase;
  roundWinner: Player | 'draw' | null;
  gameWinner: Player | null; // null con phase 'game_over' significa serie empatada
  players: { player1: string | null; player2: string | null };
}

export interface SessionStats { wins: number; losses: number; draws: number }
