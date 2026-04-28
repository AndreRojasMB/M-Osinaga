import type { BoxProps } from '@mui/material/Box';

import { useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';

type RevealOnScrollProps = BoxProps & {
  delay?: number;
  distance?: number;
  duration?: number;
  threshold?: number;
};

export function RevealOnScroll({
  delay = 0,
  distance = 20,
  duration = 760,
  threshold = 0.18,
  sx,
  children,
  ...other
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${distance}px, 0)`,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'ease, cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`,
        ...sx,
      }}
      {...other}
    >
      {children}
    </Box>
  );
}
