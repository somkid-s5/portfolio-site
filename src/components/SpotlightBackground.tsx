'use client';

import React, { useEffect, useState } from 'react';

export default function SpotlightBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setHasMoved(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {hasMoved && (
        <div
          className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300 hidden md:block"
          style={{
            background: `radial-gradient(640px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.055), transparent 45%)`,
          }}
          aria-hidden="true"
        />
      )}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute -top-40 right-[-10%] w-[620px] h-[620px] rounded-full bg-teal-500/[0.06] blur-[140px]" />
        <div className="absolute top-[35%] -left-40 w-[520px] h-[520px] rounded-full bg-emerald-500/[0.04] blur-[140px]" />
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.06] brightness-100 contrast-125" />
        <div className="absolute inset-0 matrix-bg opacity-70" />
      </div>
    </>
  );
}
