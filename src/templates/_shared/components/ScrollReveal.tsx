import { useEffect, useRef, useState, ReactNode } from 'react';
import { Box } from '@mui/material';
import { fadeInUp, scaleUp } from '../theme/animations';

interface ScrollRevealProps {
  children: ReactNode;
  animation?: 'fadeInUp' | 'scaleUp';
  delay?: string;
  threshold?: number;
}

export function ScrollReveal({ children, animation = 'fadeInUp', delay = '0s', threshold = 0.1 }: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  const animationName = animation === 'fadeInUp' ? fadeInUp : scaleUp;

  return (
    <Box
      ref={ref}
      sx={{
        opacity: isVisible ? 1 : 0,
        animation: isVisible ? `${animationName} 0.8s ease-out ${delay} both` : 'none',
      }}
    >
      {children}
    </Box>
  );
}
