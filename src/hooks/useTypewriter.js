import { useState, useEffect, useRef, useCallback } from 'react';

// Returns a character COUNT. speed = ms per tick (2 chars/tick); <= 0 is instant. resetKey restarts typing.
export function useTypewriter(text, speed = 18, resetKey = text) {
  const len = text?.length ?? 0;
  const [progress, setProgress] = useState({ key: resetKey, count: 0 });
  const instant = speed <= 0;
  const stored = progress.key === resetKey ? progress.count : 0;
  const count = instant ? len : Math.min(stored, len);
  const finished = count >= len;
  const countRef = useRef(0);
  countRef.current = count;

  useEffect(() => {
    if (instant || finished) return undefined;
    let n = countRef.current;
    const id = setInterval(() => {
      n = Math.min(n + 2, len);
      setProgress({ key: resetKey, count: n });
      if (n >= len) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [resetKey, len, speed, instant, finished]);

  const skip = useCallback(() => setProgress({ key: resetKey, count: len }), [resetKey, len]);
  return { count, done: finished, skip };
}
