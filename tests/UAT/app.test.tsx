import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import Index from '@/app/index';
import * as rooms from '@/services/rooms';
import type { GameState } from '@/types/game';
import { getInitialGameState } from '@/utils/gameLogic';

jest.mock('@/services/firebase', () => ({ db: {} }));
jest.mock('@/services/rooms', () => ({ createRoom: jest.fn(), joinRoom: jest.fn(), watchRoom: jest.fn() }));
jest.mock('expo-audio', () => {
  const player = { play: jest.fn(), pause: jest.fn(), seekTo: jest.fn(() => Promise.resolve()), playing: false };
  return {
    setAudioModeAsync: jest.fn(() => Promise.resolve()),
    useAudioPlayer: () => player,
    useAudioPlayerStatus: () => ({ playing: false, isLoaded: false }),
  };
});

// Las animaciones en bucle dejarían temporizadores vivos al acabar cada prueba.
jest.useFakeTimers();
jest.setTimeout(30_000); // el primer render carga toda la app y es lento en frío

const mocked = jest.mocked(rooms);
let sendState: (state: GameState) => void;
const stopWatching = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  mocked.watchRoom.mockImplementation((_db, _code, onState) => {
    sendState = onState;
    return stopWatching;
  });
});

const press = async (label: string) => { await fireEvent.press(await screen.findByText(label)); };

async function openJoinForm(code: string) {
  await render(<Index />);
  await press('MULTIJUGADOR');
  await press('UNIRSE A SALA');
  await fireEvent.changeText(await screen.findByPlaceholderText('XXXXXX'), code);
  await press('ENTRAR');
}

test('si la sala no existe, el aviso se ve en el menú', async () => {
  // Antes la app pasaba a la pantalla de espera, sin código, sin aviso y sin salida.
  mocked.joinRoom.mockResolvedValue('not_found');
  await openJoinForm('ABCDEF');
  expect(await screen.findByText('Sala no encontrada. Verifica el código.')).toBeTruthy();
  expect(screen.queryByText('SALA CREADA · ESPERANDO RIVAL')).toBeNull();
});

test('sin conexión al crear, se queda en el menú y lo explica', async () => {
  mocked.createRoom.mockRejectedValue(new Error('offline'));
  await render(<Index />);
  await press('MULTIJUGADOR');
  await press('CREAR SALA');
  expect(await screen.findByText('Error al crear la sala. Verifica tu conexión.')).toBeTruthy();
});

test('crear sala, cancelar la espera y volver al menú', async () => {
  mocked.createRoom.mockResolvedValue('ABCDEF');
  await render(<Index />);
  await press('MULTIJUGADOR');
  await press('CREAR SALA');
  expect(await screen.findByText('SALA CREADA · ESPERANDO RIVAL')).toBeTruthy();
  await press('CANCELAR');
  expect(await screen.findByText('MODO SOLO')).toBeTruthy();
  expect(stopWatching).toHaveBeenCalled();
});

test('serie empatada: se anuncia empate y no derrota', async () => {
  mocked.joinRoom.mockResolvedValue('ok');
  await openJoinForm('ABCDEF');
  await waitFor(() => expect(mocked.watchRoom).toHaveBeenCalled());
  await act(async () => sendState({
    ...getInitialGameState(), phase: 'game_over', round: 5, roundWinner: 'draw', scores: { player1: 2, player2: 2 },
  }));
  expect(await screen.findByText('EMPATE')).toBeTruthy();
  expect(screen.queryByText('¡DERROTA!')).toBeNull();
});

test('modo solo: al salir mientras piensa la máquina, la partida nueva empieza limpia', async () => {
  await render(<Index />);
  await press('MODO SOLO');
  await press('FÁCIL');
  await fireEvent.press((await screen.findAllByLabelText(/^Casilla/))[0]);
  expect(await screen.findByText('IA PENSANDO...')).toBeTruthy();
  await press('SALIR');
  await press('MODO SOLO');
  await press('FÁCIL');
  expect(await screen.findByText('TU TURNO')).toBeTruthy();
});
