import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', className = '' }) => {
  return (
    <div className={`w-full overflow-hidden whitespace-nowrap border-y-2 border-black bg-yellow-400 py-3 ${className}`}>
      <motion.div
        className="inline-block"
        animate={{
          x: direction === 'left' ? [0, -1000] : [-1000, 0],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="mx-4 text-xl font-bold font-mono tracking-widest text-black uppercase">
            {text} <span className="text-pink-600">★</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};