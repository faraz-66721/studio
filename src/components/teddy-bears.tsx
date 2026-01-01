'use client';

import { useEffect, useState } from 'react';

interface TeddyBearProps {
  triggerWave: number;
}

const TeddyBearSVG = ({
  isWaving,
  className,
}: {
  isWaving: boolean;
  className?: string;
}) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g fill="#A56A2A">
      {/* Ears */}
      <circle cx="28" cy="25" r="8" />
      <circle cx="72" cy="25" r="8" />
      <g fill="#C48C4A">
        <circle cx="28" cy="25" r="5" />
        <circle cx="72" cy="25" r="5" />
      </g>
      {/* Head */}
      <circle cx="50" cy="40" r="25" />
      {/* Body */}
      <ellipse cx="50" cy="80" rx="20" ry="22" />
      {/* Snout */}
      <g fill="#C48C4A">
        <ellipse cx="50" cy="48" rx="10" ry="8" />
      </g>
      {/* Nose and Mouth */}
      <g fill="#5C3A1A">
        <ellipse cx="50" cy="45" rx="3" ry="2" />
        <path d="M 50 47 v 5" stroke="#5C3A1A" strokeWidth="0.5" />
        <path
          d="M 45 52 a 5 5 0 0 0 10 0"
          fill="none"
          stroke="#5C3A1A"
          strokeWidth="0.5"
        />
      </g>
      {/* Eyes */}
      <g className="origin-center animate-blink">
        <circle cx="40" cy="35" r="2" fill="black" />
        <circle cx="60" cy="35" r="2" fill="black" />
      </g>
      {/* Legs */}
      <ellipse cx="40" cy="100" rx="7" ry="9" />
      <ellipse cx="60" cy="100" rx="7" ry="9" />
      {/* Arms */}
      <g className={isWaving ? 'animate-wave' : ''} style={{ transformOrigin: '28px 70px' }}>
        <ellipse cx="30" cy="75" rx="6" ry="12" transform="rotate(-30 30 75)" />
      </g>
      <ellipse cx="70" cy="75" rx="6" ry="12" transform="rotate(30 70 75)" />
    </g>
  </svg>
);

const TeddyBears = ({ triggerWave }: TeddyBearProps) => {
  const [isWaving, setIsWaving] = useState(false);

  useEffect(() => {
    if (triggerWave > 0) {
      setIsWaving(true);
      const timer = setTimeout(() => setIsWaving(false), 1000); // Animation duration is 0.8s
      return () => clearTimeout(timer);
    }
  }, [triggerWave]);

  return (
    <div className="relative w-full h-28 sm:h-32 md:h-40 flex justify-center items-end">
        <TeddyBearSVG isWaving={false} className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 -mr-6 sm:-mr-8 transform -rotate-12"/>
        <TeddyBearSVG isWaving={isWaving} className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 transform rotate-12"/>
    </div>
  );
};

export default TeddyBears;
