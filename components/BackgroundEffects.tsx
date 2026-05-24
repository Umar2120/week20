'use client';

import { useEffect, useState } from 'react';

const blobs = [
  { top: '10%', left: '15%', size: 180, delay: 0 },
  { top: '30%', left: '75%', size: 240, delay: 400 },
  { top: '70%', left: '20%', size: 200, delay: 800 },
  { top: '55%', left: '80%', size: 150, delay: 1200 },
];

export default function BackgroundEffects() {
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPointer({ x: event.clientX, y: event.clientY, active: true });
    };
    const handleLeave = () => setPointer((state) => ({ ...state, active: false }));

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, []);

  return (
    <>
      <div className="background-glow" />
      {blobs.map((blob, index) => (
        <div
          key={index}
          className="floating-blob"
          style={{
            top: blob.top,
            left: blob.left,
            width: blob.size,
            height: blob.size,
            animationDelay: `${blob.delay}ms`,
          }}
        />
      ))}
      <div
        className={`custom-cursor${pointer.active ? ' active' : ''}`}
        style={{ transform: `translate3d(${pointer.x - 16}px, ${pointer.y - 16}px, 0)` }}
      />
    </>
  );
}
