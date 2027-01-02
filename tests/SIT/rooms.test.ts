// Dos clientes reales de Firebase contra el emulador, con database.rules.json aplicado.
import { deleteApp, initializeApp, type FirebaseApp } from 'firebase/app';
import { connectDatabaseEmulator, get, getDatabase, ref, remove, set, update, type Database } from 'firebase/database';
import type { GameState, Player } from '@/types/game';
import { advanceRound, createRoom, joinRoom, parseRoom, playMove, watchRoom } from '@/services/rooms';

const PROJECT = 'demo-tictactoe';
const [host, port] = (process.env.FIREBASE_DATABASE_EMULATOR_HOST ?? '').split(':');

const apps: FirebaseApp[] = [];
const stops: (() => void)[] = [];

function client(name: string): Database {
  const app = initializeApp({ projectId: PROJECT, databaseURL: `https://${PROJECT}-default-rtdb.firebaseio.com` }, name);
  apps.push(app);
  const db = getDatabase(app);
  connectDatabaseEmulator(db, host, Number(port));
  return db;
}

let ana: Database, beto: Database, carla: Database, observer: Database;
beforeAll(() => {
  if (!host) throw new Error('Ejecuta estas pruebas con: npm run test:reglas');
  [ana, beto, carla, observer] = ['ana', 'beto', 'carla', 'observer'].map(client);
});
afterEach(() => { stops.splice(0).forEach(stop => stop()); });
afterAll(() => Promise.all(apps.map(deleteApp)));

/**
 * Estado que tiene el servidor. Lee un cliente que no escucha la sala: en los demás, get() devuelve
 * su copia local, que puede no tener aún la última jugada del rival.
 */
const read = async (code: string): Promise<GameState> =>
  parseRoom((await get(ref(observer, `rooms/${code}`))).val());

/** Se suscribe como hace la app y espera al primer estado. */
const watch = (db: Database, code: string) =>
  new Promise<void>((resolve, reject) => {
    stops.push(watchRoom(db, code, () => resolve(), reject));
  });

/** Espera a que a ese cliente le llegue un estado que cumpla la condición. */
const sees = (db: Database, code: string, condition: (state: GameState) => boolean) =>
  new Promise<void>((resolve, reject) => {
    stops.push(watchRoom(db, code, state => { if (condition(state)) resolve(); }, reject));
  });

/** Juega como en la app: el tablero solo se puede tocar cuando la pantalla muestra tu turno. */
async function play(db: Database, code: string, player: Player, cell: number) {
  await sees(db, code, state => state.phase === 'playing' && state.currentTurn === player);
  return playMove(db, code, player, cell);
}

async function startGame() {
  const code = await createRoom(ana);
  expect(await joinRoom(beto, code)).toBe('ok');
  await Promise.all([watch(ana, code), watch(beto, code)]);
  return code;
}

describe('sala', () => {
  test('crear, unirse y jugar por turnos', async () => {
    const code = await startGame();
    expect(await play(ana, code, 'player1', 0)).toBe(true);
    expect(await play(beto, code, 'player2', 4)).toBe(true);
    const state = await read(code);
    expect(state.board).toEqual(['O', null, null, null, 'X', null, null, null, null]);
    expect(state.currentTurn).toBe('player1');
  });

  test('si dos personas entran a la vez, solo una obtiene el puesto', async () => {
    const code = await createRoom(ana);
    const results = await Promise.all([joinRoom(beto, code), joinRoom(carla, code)]);
    expect(results.sort()).toEqual(['full', 'ok']);
  });

  test('unirse a una sala en juego no reinicia la partida', async () => {
    const code = await startGame();
    await playMove(ana, code, 'player1', 0);
    expect(await joinRoom(carla, code)).toBe('full');
    expect((await read(code)).board[0]).toBe('O');
  });

  test('un código inexistente o mal escrito no crea nada', async () => {
    expect(await joinRoom(beto, 'ZZZZZZ')).toBe('not_found');
    expect(await joinRoom(beto, '../..')).toBe('not_found');
    expect((await get(ref(ana, 'rooms/ZZZZZZ'))).exists()).toBe(false);
  });

  test('jugadas fuera de turno o en casilla ocupada no cambian nada', async () => {
    const code = await startGame();
    expect(await playMove(beto, code, 'player2', 0)).toBe(false);
    await play(ana, code, 'player1', 0);
    // En su turno, para que el rechazo se deba a la casilla ocupada.
    expect(await play(beto, code, 'player2', 0)).toBe(false);
    expect((await read(code)).board[0]).toBe('O');
  });

  test('si ambos pulsan "siguiente ronda" a la vez, avanza una', async () => {
    const code = await startGame();
    for (const [db, player, cell] of [
      [ana, 'player1', 0], [beto, 'player2', 3], [ana, 'player1', 1], [beto, 'player2', 4], [ana, 'player1', 2],
    ] as const) await play(db, code, player, cell);
    expect((await read(code)).phase).toBe('round_over');
    await Promise.all([ana, beto].map(db => sees(db, code, state => state.phase === 'round_over')));
    const done = await Promise.all([advanceRound(ana, code), advanceRound(beto, code)]);
    expect(done.filter(Boolean)).toHaveLength(1);
    expect((await read(code)).round).toBe(2);
  });

  test('dejar de escuchar corta los avisos de esa sala', async () => {
    const code = await startGame();
    const onState = jest.fn();
    const stop = watchRoom(beto, code, onState, () => {});
    stop();
    onState.mockClear();
    await playMove(ana, code, 'player1', 0);
    await get(ref(beto, `rooms/${code}`)); // da tiempo a que el aviso llegara a beto
    expect(onState).not.toHaveBeenCalled();
  });
});

describe('reglas de la base', () => {
  // Cada rechazo esperado imprime un aviso largo del SDK.
  beforeAll(() => { jest.spyOn(console, 'warn').mockImplementation(() => {}); });

  const denied = (action: Promise<unknown>) => expect(action).rejects.toThrow(/permission/i);

  test('no se puede leer la lista de salas ni la raíz', async () => {
    await denied(get(ref(ana, 'rooms')));
    await denied(get(ref(ana, '/')));
  });

  test('no se puede escribir fuera de rooms ni con un código no válido', async () => {
    await denied(set(ref(ana, 'otra'), 1));
    await denied(set(ref(ana, 'rooms/abc'), { phase: 'waiting' }));
  });

  test('una sala en juego no se puede borrar, volver a la espera ni quedarse sin rival', async () => {
    const code = await startGame();
    const room = ref(beto, `rooms/${code}`);
    await denied(remove(room));
    await denied(update(room, { phase: 'waiting' }));
    await denied(remove(ref(beto, `rooms/${code}/players/player2`)));
  });

  test('no se admiten datos ajenos al juego', async () => {
    const code = await startGame();
    await denied(update(ref(beto, `rooms/${code}`), { nota: 'x' }));
    await denied(update(ref(beto, `rooms/${code}/board`), { 0: 'Z' }));
    await denied(set(ref(beto, `rooms/${code}/board`), 'texto'));
    await denied(update(ref(beto, `rooms/${code}/scores`), { player2: 99 }));
  });

  test('una sala nueva tiene que nacer en espera', async () => {
    const code = await startGame();
    const copy = (await get(ref(ana, `rooms/${code}`))).val();
    const other = code === 'AAAAAA' ? 'BBBBBB' : 'AAAAAA';
    await denied(set(ref(ana, `rooms/${other}`), {
      ...copy, players: { player1: `${other}_p1`, player2: `${other}_p2` },
    }));
  });
});
