'use client';

import {motion, useAnimationFrame, useMotionValue} from 'framer-motion';
import {useEffect, useMemo, useRef, useState} from 'react';

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

type Props = {
  items: React.ReactNode[];
  direction: 'left' | 'right';
  speed?: number; // seconds per full loop
  paused?: boolean;
};

export function Marquee({items, direction, speed = 30, paused = false}: Props) {
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [loopWidth, setLoopWidth] = useState(0);

  const duplicated = useMemo(() => [...items, ...items, ...items], [items]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const total = trackRef.current.scrollWidth;
      setLoopWidth(total / 3);

      // Ensure we're in the expected range.
      x.set(direction === 'left' ? 0 : -total / 3);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction, duplicated.length]);

  useAnimationFrame((_t, delta) => {
    if (paused || loopWidth <= 0) return;

    const sign = direction === 'left' ? -1 : 1;
    const pxPerMs = loopWidth / (speed * 1000);
    const next = x.get() + sign * pxPerMs * delta;

    x.set(wrap(-loopWidth, 0, next));
  });

  return (
    <div className="overflow-hidden">
      <motion.div
        ref={trackRef}
        style={{x}}
        className="flex w-max gap-10"
        aria-hidden
      >
        {duplicated.map((node, i) => (
          <div key={i} className="shrink-0">
            {node}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
