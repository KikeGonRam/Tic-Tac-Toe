import { useEffect, useRef, useState } from 'react';

export const TURN_SECONDS = 15;

/** Cuenta atrás del turno. Al llegar a cero llama una vez a onExpire. */
export function useTurnTimer(active: boolean, onExpire: () => void) {
  const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
  const onExpireRef = useRef(onExpire);
  useEffect(() => { onExpireRef.current = onExpire; });

  useEffect(() => {
    if (!active) return;
    let left = TURN_SECONDS;
    const timer = setInterval(() => {
      left -= 1;
      setTimeLeft(left);
      if (left > 0) return;
      clearInterval(timer);
      onExpireRef.current();
    }, 1000);
    return () => {
      clearInterval(timer);
      setTimeLeft(TURN_SECONDS);
    };
  }, [active]);

  return { timeLeft, fraction: timeLeft / TURN_SECONDS, isUrgent: timeLeft <= 5 };
}
