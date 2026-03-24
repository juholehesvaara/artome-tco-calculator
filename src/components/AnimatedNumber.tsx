import { useEffect, useRef, useState } from 'react';

interface Props {
  value: number;
  formatter?: (v: number) => string;
  duration?: number;
  className?: string;
}

export default function AnimatedNumber({ value, formatter, duration = 800, className }: Props) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  const raf = useRef<number>(undefined);

  useEffect(() => {
    const start = prev.current;
    const diff = value - start;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) {
        raf.current = requestAnimationFrame(animate);
      } else {
        prev.current = value;
      }
    };

    raf.current = requestAnimationFrame(animate);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [value, duration]);

  return <span className={className}>{formatter ? formatter(Math.round(display)) : Math.round(display).toLocaleString()}</span>;
}
