import React from 'react';
import { motion } from 'framer-motion';

interface StickerProps {
  children: React.ReactNode;
  initialX?: number;
  initialY?: number;
  rotate?: number;
  className?: string;
  delay?: number;
}

export const Sticker: React.FC<StickerProps> = ({ 
  children, 
  initialX = 0, 
  initialY = 0, 
  rotate = 0,
  className = "",
  delay = 0
}) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -2000, right: 2000, top: -2000, bottom: 2000 }}
      whileHover={{ scale: 1.1, zIndex: 50, rotate: rotate + 10, cursor: 'grab' }}
      whileDrag={{ scale: 1.2, zIndex: 100, cursor: 'grabbing' }}
      initial={{ opacity: 0, scale: 0, rotate: 0, x: initialX, y: initialY }}
      animate={{ opacity: 1, scale: 1, rotate: rotate }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay: delay 
      }}
      className={`absolute select-none pointer-events-auto ${className}`}
    >
      {children}
    </motion.div>
  );
};

// Pre-defined Sticker Graphics (SVG Wrappers)
export const StarSticker = ({ color = "#FF00FF" }: { color?: string }) => (
  <svg width="80" height="80" viewBox="0 0 24 24" fill={color} stroke="black" strokeWidth="1.5">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

export const LightningSticker = ({ color = "#FFFF00" }: { color?: string }) => (
  <svg width="60" height="100" viewBox="0 0 24 24" fill={color} stroke="black" strokeWidth="1.5">
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

export const CircleSticker = ({ text = "NEW" }: { text?: string }) => (
  <div className="w-20 h-20 rounded-full bg-blue-500 border-2 border-black flex items-center justify-center animate-spin-slow">
    <div className="text-white font-bold text-xs">{text}</div>
  </div>
);