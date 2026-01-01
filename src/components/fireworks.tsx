'use client';

import { useState, useEffect } from 'react';

const Fireworks = () => {
  const [fireworks, setFireworks] = useState<
    { id: number; style: React.CSSProperties }[]
  >([]);
  const fireworkCount = 15;

  useEffect(() => {
    const generateFireworks = () => {
      const newFireworks = Array.from({ length: fireworkCount }).map((_, i) => {
        const size = Math.random() * 5 + 2;
        return {
          id: i,
          style: {
            left: `${Math.random() * 100}%`,
            bottom: `${Math.random() * 50 - 10}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${Math.random() * 2 + 3}s`,
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 70%)`,
          },
        };
      });
      setFireworks(newFireworks);
    };

    generateFireworks();
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {fireworks.map(fw => (
        <div key={fw.id}>
          <div
            className="absolute rounded-full opacity-0"
            style={{
              ...fw.style,
              transform: 'translateY(100vh)',
              animationName: 'firework-fly',
              animationTimingFunction: 'ease-out',
              animationFillMode: 'forwards',
              animationIterationCount: 'infinite',
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default Fireworks;
