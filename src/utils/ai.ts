// Rival de la máquina: al azar en fácil, minimax completo en difícil.
import type { Board, Difficulty } from '@/types/game';
import { checkWinner, freeCells, isBoardFull } from '@/utils/gameLogic';

function minimax(board: Board, isMaximizing: boolean, depth = 0): number {
  const { winner } = checkWinner(board);
  if (winner === 'X') return 10 - depth;
  if (winner === 'O') return depth - 10;
  if (isBoardFull(board)) return 0;

  const scores = freeCells(board).map(idx => {
    const b = [...board];
    b[idx] = isMaximizing ? 'X' : 'O';
    return minimax(b, !isMaximizing, depth + 1);
  });
  return isMaximizing ? Math.max(...scores) : Math.min(...scores);
}

export function randomMove(board: Board): number {
  const available = freeCells(board);
  if (available.length === 0) return -1;
  return available[Math.floor(Math.random() * available.length)];
}

export function getAIMove(board: Board, difficulty: Difficulty): number {
  if (difficulty === 'easy') return randomMove(board);

  let bestScore = -Infinity;
  let bestMove = -1;
  for (const idx of freeCells(board)) {
    const b = [...board];
    b[idx] = 'X';
    const score = minimax(b, false);
    if (score > bestScore) { bestScore = score; bestMove = idx; }
  }
  return bestMove;
}
