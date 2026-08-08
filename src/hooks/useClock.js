import { useState, useEffect, useRef } from 'react';

/**
 * useClock
 * Drives a single shared "now" tick for the whole dashboard.
 * Uses requestAnimationFrame + a 1000ms threshold check instead of
 * naive setInterval(1000) so drift doesn't accumulate and the tab
 * doesn't burn cycles when backgrounded (rAF pauses automatically).
 */
export function useClock() {
  const [now, setNow] = useState(() => new Date());
  const lastTick = useRef(Date.now());
  const rafId = useRef(null);

  useEffect(() => {
    const loop = () => {
      const current = Date.now();
      if (current - lastTick.current >= 1000) {
        lastTick.current = current;
        setNow(new Date());
      }
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  return now;
}
