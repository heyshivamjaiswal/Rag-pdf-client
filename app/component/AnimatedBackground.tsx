'use client';

import { useEffect, useRef, useState } from 'react';

export default function AnimatedBackground() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setVisible(false), 3000);
    };

    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      clearTimeout(timeout);
    };
  }, [visible]);

  return (
    <>
      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          zIndex: 2,
          opacity: visible ? 1 : 0,
          background: `radial-gradient(320px at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.04), transparent 70%)`,
        }}
      />

      {/* Crosshair reticle that follows cursor */}
      <div
        className="fixed pointer-events-none transition-opacity duration-500"
        style={{
          zIndex: 9999,
          left: pos.x,
          top: pos.y,
          transform: 'translate(-50%, -50%)',
          opacity: visible ? 0.35 : 0,
        }}
      >
        {/* Outer ring */}
        <div
          style={{
            position: 'absolute',
            width: 28,
            height: 28,
            border: '1px solid rgba(255,255,255,0.6)',
            borderRadius: '50%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }}
        />
        {/* Cross lines */}
        <div
          style={{
            position: 'absolute',
            width: 8,
            height: 1,
            background: 'rgba(255,255,255,0.6)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 1,
            height: 8,
            background: 'rgba(255,255,255,0.6)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
          }}
        />
      </div>
    </>
  );
}
