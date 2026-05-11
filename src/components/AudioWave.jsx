import React, { useEffect, useRef } from 'react';

export default function AudioWave({ isPlaying, color = '#e8b84b', barCount = 40 }) {
  const barsRef = useRef([]);

  useEffect(() => {
    if (!isPlaying) return;
    const intervals = [];
    barsRef.current.forEach((bar, i) => {
      if (!bar) return;
      const animate = () => {
        const height = isPlaying
          ? Math.random() * 80 + 10
          : 5;
        bar.style.height = `${height}%`;
        bar.style.opacity = isPlaying ? (0.4 + Math.random() * 0.6) : 0.2;
      };
      const delay = Math.random() * 200;
      const interval = setInterval(animate, 80 + Math.random() * 120);
      intervals.push(interval);
    });
    return () => intervals.forEach(clearInterval);
  }, [isPlaying]);

  return (
    <div className="flex items-end justify-center gap-[3px]" style={{ height: '80px' }}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          ref={el => barsRef.current[i] = el}
          style={{
            width: '3px',
            height: isPlaying ? `${Math.random() * 60 + 10}%` : '8%',
            background: color,
            borderRadius: '2px 2px 0 0',
            opacity: isPlaying ? 0.7 : 0.2,
            transition: 'height 0.12s ease, opacity 0.3s ease',
            transformOrigin: 'bottom',
          }}
        />
      ))}
    </div>
  );
}
