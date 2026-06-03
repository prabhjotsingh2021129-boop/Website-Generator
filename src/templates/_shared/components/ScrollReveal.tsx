import { useEffect, useRef, useState, ReactNode } from 'react';
import { Box } from '@mui/material';
import { fadeInUp, scaleUp } from '../theme/animations';

interface ScrollRevealProps {
  children: ReactNode;
  animation?: 'fadeInUp' | 'scaleUp';
  delay?: string;
  threshold?: number;
  staggerChildren?: boolean;
}

export function ScrollReveal({ 
  children, 
  animation = 'fadeInUp', 
  delay = '0s', 
  threshold = 0.1,
  staggerChildren = true // Enabled by default for Hero-like effect
}: ScrollRevealProps) {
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
        ...(staggerChildren ? {
          // If staggering, the container itself doesn't animate opacity, its children do
          '& > * > *': {
            opacity: 0,
            animation: isVisible ? `${animationName} 0.8s cubic-bezier(0.4, 0, 0.2, 1) both` : 'none',
          },
          '& > * > *:nth-of-type(1)': { animationDelay: '0.1s' },
          '& > * > *:nth-of-type(2)': { animationDelay: '0.2s' },
          '& > * > *:nth-of-type(3)': { animationDelay: '0.3s' },
          '& > * > *:nth-of-type(4)': { animationDelay: '0.4s' },
          '& > * > *:nth-of-type(5)': { animationDelay: '0.5s' },
          '& > * > *:nth-of-type(6)': { animationDelay: '0.6s' },
        } : {
          // If not staggering, animate the whole container
          opacity: isVisible ? 1 : 0,
          animation: isVisible ? `${animationName} 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay} both` : 'none',
        })
      }}
    >
      {children}
    </Box>
  );
}
