// Operaciones de una sala en Firebase. Toda escritura pasa por una transacción: se decide sobre el
// estado que tiene el servidor en ese momento y no sobre una copia local que puede estar vieja.
import { get, onValue, ref, runTransaction, type Database, type DatabaseReference } from 'firebase/database';
import type { GameState, Player } from '@/types/game';
import { applyMove, getInitialGameState, normalizeBoard, restartSeries, seatPlayer2, startNextRound } from '@/utils/gameLogic';
import { generateRoomCode, isValidRoomCode } from '@/utils/roomCode';

export type JoinResult = 'ok' | 'not_found' | 'full';

const roomRef = (db: Database, code: string) => ref(db, `rooms/${code}`);

/** Completa los campos que Firebase omite por valer null. */
export function parseRoom(raw: any): GameState {
  return {
    ...raw,
    board: normalizeBoard(raw.board),
    roundWinner: raw.roundWinner ?? null,
    gameWinner: raw.gameWinner ?? null,
    players: { player1: raw.players?.player1 ?? null, player2: raw.players?.player2 ?? null },
  };
}

/** Aplica un cambio a la sala. Devuelve false si las reglas del juego ya no lo permiten. */
async function updateRoom(
  room: DatabaseReference,
  change: (state: GameState) => GameState | null,
): Promise<boolean> {
  const result = await runTransaction(room, raw => {
    // Con null todavía no hay datos locales: al devolverlo, Firebase repite con los del servidor.
    if (raw === null) return raw;
    return change(parseRoom(raw)) ?? undefined; // undefined cancela la transacción
  });
  return result.committed && result.snapshot.exists();
}

export async function createRoom(db: Database): Promise<string> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateRoomCode();
    const room = roomRef(db, code);
    if ((await get(room)).exists()) continue; // código en uso
    const result = await runTransaction(room, raw =>
      raw === null
        ? { ...getInitialGameState(), players: { player1: `${code}_p1`, player2: null } }
        : undefined,
    );
    if (result.committed) return code;
  }
  throw new Error('No se encontró un código de sala libre');
}

export async function joinRoom(db: Database, code: string): Promise<JoinResult> {
  if (!isValidRoomCode(code)) return 'not_found';
  const room = roomRef(db, code);
  if (!(await get(room)).exists()) return 'not_found'; // get() falla sin conexión; onValue esperaría sin fin

  // Mantiene los datos en memoria mientras dura la transacción, para que no arranque con null.
  let stop = () => {};
  try {
    await new Promise<void>((resolve, reject) => {
      stop = onValue(room, () => resolve(), reject);
    });
    return (await updateRoom(room, state => seatPlayer2(state, `${code}_p2`))) ? 'ok' : 'full';
  } finally {
    stop();
  }
}

/** Escucha la sala. Devuelve la función que deja de escuchar. */
export function watchRoom(
  db: Database,
  code: string,
  onState: (state: GameState) => void,
  onError: () => void,
): () => void {
  return onValue(
    roomRef(db, code),
    snapshot => { if (snapshot.exists()) onState(parseRoom(snapshot.val())); },
    onError,
  );
}

export const playMove = (db: Database, code: string, player: Player, index: number) =>
  updateRoom(roomRef(db, code), state => applyMove(state, index, player));

// Cualquiera de los dos puede avanzar; si pulsan a la vez, solo cuenta el primero.
export const advanceRound = (db: Database, code: string) => updateRoom(roomRef(db, code), startNextRound);
export const restartRoom = (db: Database, code: string) => updateRoom(roomRef(db, code), restartSeries);
