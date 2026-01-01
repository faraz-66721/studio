'use client';

import { useState, useEffect } from 'react';

const HeartIcon = () => (
  <svg
    className="w-full h-full text-accent/70"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const SparkleIcon = () => (
  <svg 
    className="w-full h-full text-primary/70"
    fill="currentColor"
    viewBox="0 0 512 512"
  >
    <path d="M256 0L296.6 156.4l156.4 40.6L311.4 311.4l40.6 156.4L256 408.4l-96.6 59.4 40.6-156.4L55.4 197l156.4-40.6L256 0z"/>
  </svg>
)

const SparklesOverlay = () => {
  const [elements, setElements] = useState<
    { id: number; style: React.CSSProperties; icon: 'heart' | 'sparkle' }[]
  >([]);
  const elementCount = 30;

  useEffect(() => {
    const newElements = Array.from({ length: elementCount }).map((_, i) => {
      const isHeart = Math.random() > 0.6;
      const size = isHeart ? Math.random() * 20 + 10 : Math.random() * 10 + 5;
      return {
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 20 + 100}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${Math.random() * 10 + 10}s`,
        },
        icon: isHeart ? 'heart' : 'sparkle',
      };
    });
    setElements(newElements);
  }, []);

  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {elements.map(el => (
        <div key={el.id} className="absolute animate-float" style={el.style}>
          {el.icon === 'heart' ? <HeartIcon /> : <SparkleIcon />}
        </div>
      ))}
    </div>
  );
};

export default SparklesOverlay;
