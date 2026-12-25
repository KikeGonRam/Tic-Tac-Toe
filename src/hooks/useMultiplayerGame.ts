import { useCallback, useEffect, useRef, useState } from 'react';
import { db } from '@/services/firebase';
import type { GameState, Player } from '@/types/game';
import { checkWinner } from '@/utils/gameLogic';
import * as rooms from '@/services/rooms';

interface Seat { code: string; role: Player }

export function useMultiplayerGame() {
  const [seat, setSeat] = useState<Seat | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const movingRef = useRef(false); // evita un segundo toque mientras se guarda el primero

  const leaveRoom = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    setSeat(null);
    setGameState(null);
    setError(null);
  }, []);

  useEffect(() => () => stopRef.current?.(), []);

  const enterRoom = useCallback((code: string, role: Player) => {
    stopRef.current?.();
    setGameState(null);
    setSeat({ code, role });
    stopRef.current = rooms.watchRoom(db, code, setGameState, () => {
      leaveRoom();
      setError('Se perdió el acceso a la sala.');
    });
  }, [leaveRoom]);

  const createRoom = useCallback(async () => {
    setError(null);
    try {
      enterRoom(await rooms.createRoom(db), 'player1');
    } catch {
      setError('Error al crear la sala. Verifica tu conexión.');
    }
  }, [enterRoom]);

  const joinRoom = useCallback(async (rawCode: string) => {
    setError(null);
    const code = rawCode.trim().toUpperCase();
    try {
      const result = await rooms.joinRoom(db, code);
      if (result === 'ok') enterRoom(code, 'player2');
      else setError(result === 'full' ? 'La sala ya está llena.' : 'Sala no encontrada. Verifica el código.');
    } catch {
      setError('Error al unirse. Verifica tu conexión y el código.');
    }
  }, [enterRoom]);

  const makeMove = useCallback(async (index: number) => {
    if (!seat || movingRef.current) return;
    movingRef.current = true;
    try {
      await rooms.playMove(db, seat.code, seat.role, index);
    } catch {
      // Sin conexión: el tablero sigue mostrando el estado del servidor y se puede repetir la jugada.
    } finally {
      movingRef.current = false;
    }
  }, [seat]);

  const nextRound = useCallback(() => {
    if (seat) rooms.advanceRound(db, seat.code).catch(() => {});
  }, [seat]);

  const resetGame = useCallback(() => {
    if (seat) rooms.restartRoom(db, seat.code).catch(() => {});
  }, [seat]);

  return {
    gameState,
    myRole: seat?.role ?? null,
    roomCode: seat?.code ?? null,
    error,
    isMyTurn: gameState?.phase === 'playing' && gameState.currentTurn === seat?.role,
    winningCombo: gameState ? checkWinner(gameState.board).combo : null,
    createRoom, joinRoom, makeMove, nextRound, resetGame, leaveRoom,
  };
}
