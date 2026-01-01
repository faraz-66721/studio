'use client';

import { useState, useEffect, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps extends HTMLAttributes<HTMLHeadingElement> {
  phrases: string[];
  typingSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  onPhraseChange?: () => void;
}

const AnimatedText = ({
  phrases,
  typingSpeed = 100,
  deleteSpeed = 50,
  pauseDuration = 2000,
  onPhraseChange,
  className,
  ...props
}: AnimatedTextProps) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        setText(currentPhrase.substring(0, text.length - 1));
      } else {
        setText(currentPhrase.substring(0, text.length + 1));
      }

      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        if (onPhraseChange) {
          onPhraseChange();
        }
      }
    };

    const typingTimeout = setTimeout(
      handleTyping,
      isDeleting ? deleteSpeed : typingSpeed
    );

    return () => clearTimeout(typingTimeout);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deleteSpeed, pauseDuration, onPhraseChange]);

  return (
    <h1 className={cn('text-white drop-shadow-lg min-h-[1.2em]', className)} {...props}>
      {text}
      <span className="opacity-75 animate-pulse">|</span>
    </h1>
  );
};

export default AnimatedText;
