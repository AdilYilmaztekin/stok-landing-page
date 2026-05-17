import { useEffect, useRef, useState } from "react";

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

export function useCountUp(target, { duration = 2000, decimals = 0 } = {}) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return;
        done.current = true;
        const t0 = performance.now();

        const frame = (now) => {
          const raw = Math.min((now - t0) / duration, 1);
          const eased = easeOutQuad(raw);
          const v = target * eased;
          setValue(decimals > 0 ? Number(v.toFixed(decimals)) : Math.floor(v));
          if (raw < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      },
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, decimals]);

  return [value, ref];
}
