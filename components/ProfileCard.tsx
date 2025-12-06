import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config';

interface ProfileCardProps {
  onEnter: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ onEnter }) => {
  const { profile, socials } = SITE_CONFIG;

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="relative group perspective-1000"
    >
        {/* Shadow Element for Brutalist Depth */}
        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 rounded-xl" />

        {/* Main Card Content */}
        <div className="relative bg-[#60a5fa] border-2 border-black rounded-xl p-8 w-80 sm:w-96 text-center flex flex-col items-center gap-4 overflow-hidden">
            
            {/* Glossy overlay effect */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />

            {/* Avatar */}
            <div className="relative z-10">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white mb-2">
                    <img 
                        src={profile.avatar}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 border-2 border-black px-2 py-0.5 rounded-full text-xs font-bold transform rotate-6">
                    {profile.status}
                </div>
            </div>

            {/* Name & Role */}
            <div className="z-10 text-white drop-shadow-md">
                <h1 className="text-3xl font-bold font-display tracking-tight">{profile.name}</h1>
                <p className="text-sm font-mono opacity-90 mt-1">{profile.role}</p>
            </div>

            {/* Socials */}
            <div className="flex gap-4 mt-2 z-10">
                {socials.map((link, idx) => (
                    <a 
                        key={idx} 
                        href={link.url}
                        className="text-white hover:text-yellow-300 transition-colors transform hover:scale-110 hover:-rotate-6"
                        title={link.label}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {link.icon}
                    </a>
                ))}
            </div>

            {/* Bio Box */}
            <div className="bg-white/20 backdrop-blur-sm border border-white/40 p-4 rounded-lg text-xs text-white leading-relaxed mt-2 z-10 font-mono text-left w-full shadow-inner">
                <p className="mb-2">{profile.bio.text}</p>
                <p className="italic opacity-80">{profile.bio.note}</p>
            </div>

            {/* CTA Button */}
            <button 
                onClick={onEnter}
                className="mt-4 z-10 w-full bg-[#ff0055] text-white font-bold py-3 px-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 group"
            >
                <span>ENTER PLAYGROUND</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
        </div>
    </motion.div>
  );
};