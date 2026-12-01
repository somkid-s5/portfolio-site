'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Reveal = ({ children, width = '100%', delay = 0, direction = 'up' }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      },
    );

    observer.observe(node);
    return () => {
      observer.unobserve(node);
    };
  }, []);

  const getTransform = () => {
    switch (direction) {
      case 'up':
        return 'translateY(24px)';
      case 'down':
        return 'translateY(-24px)';
      case 'left':
        return 'translateX(24px)';
      case 'right':
        return 'translateX(-24px)';
      default:
        return 'translateY(24px)';
    }
  };

  return (
    <div ref={ref} style={{ position: 'relative', width }}>
      <div
        style={{
          transform: isVisible ? 'translate(0, 0)' : getTransform(),
          opacity: isVisible ? 1 : 0,
          transition: `transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, opacity 0.55s ease ${delay}s`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
