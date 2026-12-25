import { act, renderHook } from '@testing-library/react-native';
import { TURN_SECONDS, useTurnTimer } from '@/hooks/useTurnTimer';

beforeEach(() => { jest.useFakeTimers(); });
afterEach(() => { jest.useRealTimers(); });

const advance = (seconds: number) => act(async () => { jest.advanceTimersByTime(seconds * 1000); });

test('avisa una sola vez al agotarse el turno', async () => {
  const onExpire = jest.fn();
  const { result } = await renderHook(() => useTurnTimer(true, onExpire));
  await advance(TURN_SECONDS - 1);
  expect(result.current).toMatchObject({ timeLeft: 1, isUrgent: true });
  expect(onExpire).not.toHaveBeenCalled();
  await advance(10);
  expect(onExpire).toHaveBeenCalledTimes(1);
});

test('no corre fuera de mi turno y empieza de nuevo en el siguiente', async () => {
  const onExpire = jest.fn();
  const { result, rerender } = await renderHook(
    ({ active }: { active: boolean }) => useTurnTimer(active, onExpire),
    { initialProps: { active: true } },
  );
  await advance(5);
  await rerender({ active: false });
  expect(result.current.timeLeft).toBe(TURN_SECONDS);
  await advance(60);
  expect(onExpire).not.toHaveBeenCalled();
});
