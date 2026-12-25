import { useCallback, useEffect, useState } from 'react';
import type { Difficulty, GameState, Player, SessionStats } from '@/types/game';
import { getAIMove } from '@/utils/ai';
import { applyMove, checkWinner, getInitialGameState, startNextRound } from '@/utils/gameLogic';

const AI_DELAY_MS = 750;

const newSeries = (): GameState => ({
  ...getInitialGameState(),
  phase: 'playing',
  players: { player1: 'human', player2: 'ai' },
});

function addResult(stats: SessionStats, winner: Player | null): SessionStats {
  if (winner === 'player1') return { ...stats, wins: stats.wins + 1 };
  if (winner === 'player2') return { ...stats, losses: stats.losses + 1 };
  return { ...stats, draws: stats.draws + 1 };
}

interface Session { game: GameState; stats: SessionStats }

function play(session: Session, index: number, player: Player): Session {
  const game = applyMove(session.game, index, player);
  if (!game) return session;
  const stats = game.phase === 'game_over' ? addResult(session.stats, game.gameWinner) : session.stats;
  return { game, stats };
}

export function useSinglePlayerGame(difficulty: Difficulty) {
  const [{ game, stats }, setSession] = useState<Session>(() => ({
    game: newSeries(),
    stats: { wins: 0, losses: 0, draws: 0 },
  }));

  const isAIThinking = game.phase === 'playing' && game.currentTurn === 'player2';

  useEffect(() => {
    if (!isAIThinking) return;
    const timeout = setTimeout(() => {
      setSession(prev => play(prev, getAIMove(prev.game.board, difficulty), 'player2'));
    }, AI_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [isAIThinking, difficulty]);

  const makeMove = useCallback((index: number) => setSession(prev => play(prev, index, 'player1')), []);
  const nextRound = useCallback(
    () => setSession(prev => ({ ...prev, game: startNextRound(prev.game) ?? prev.game })),
    [],
  );
  const resetGame = useCallback(() => setSession(prev => ({ ...prev, game: newSeries() })), []);

  return {
    gameState: game,
    stats,
    winningCombo: checkWinner(game.board).combo,
    isAIThinking,
    isMyTurn: game.phase === 'playing' && game.currentTurn === 'player1',
    makeMove,
    nextRound,
    resetGame,
  };
}
