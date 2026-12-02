'use client';

import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
  showCursor?: boolean;
}

const Typewriter = ({
  text,
  delay = 0,
  speed = 50,
  className = '',
  showCursor = false,
}: TypewriterProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started || displayedText.length >= text.length) return;

    const typeTimeout = setTimeout(() => {
      setDisplayedText((prev) => text.slice(0, prev.length + 1));
    }, speed);
    return () => clearTimeout(typeTimeout);
  }, [started, displayedText, text, speed]);

  const isTyping = started && displayedText.length < text.length;

  return (
    <span className={className}>
      {displayedText}
      {(isTyping || showCursor) && (
        <span className="animate-cursor-blink text-emerald-500 font-bold ml-1">_</span>
      )}
    </span>
  );
};

export default Typewriter;
