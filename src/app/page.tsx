'use client';

import { useState } from 'react';
import AnimatedText from '@/components/animated-text';
import FirewallAnimation from '@/components/firewall-animation';
import GradientBackground from '@/components/gradient-background';
import MessageCard from '@/components/message-card';
import SparklesOverlay from '@/components/sparkles-overlay';
import TeddyBears from '@/components/teddy-bears';
import Fireworks from '@/components/fireworks';
import { motion } from 'framer-motion';

const phrases = [
  '🎉 Happy New Year 2026 🎉',
  '✨ This is for you ✨',
  '💖 Fatima Khalid 💖',
];

export default function Home() {
  const [textChangeTrigger, setTextChangeTrigger] = useState(0);

  const handlePhraseChange = () => {
    setTextChangeTrigger(prev => prev + 1);
  };

  return (
    <main className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
      <GradientBackground />
      <SparklesOverlay />
      <Fireworks />

      <div className="absolute top-0 left-0 right-0 h-32 md:h-48 z-0">
        <FirewallAnimation />
      </div>

      <div className="z-10 text-center flex flex-col items-center gap-8 md:gap-12 px-4">
        <AnimatedText
          phrases={phrases}
          onPhraseChange={handlePhraseChange}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold animate-text-glow"
        />
        <MessageCard />
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <TeddyBears triggerWave={textChangeTrigger} />
      </motion.div>
    </main>
  );
}
