import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Zap, LayoutGrid, User, Plus } from 'lucide-react';
import { Sticker, StarSticker, LightningSticker } from './components/Sticker';
import { Marquee } from './components/Marquee';
import { ProfileCard } from './components/ProfileCard';
import { ViewState } from './types';
import { SITE_CONFIG } from './config';

interface DynamicSticker {
  id: number;
  type: 'star' | 'lightning';
  x: number;
  y: number;
  rotate: number;
  color: string;
}

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [extraStickers, setExtraStickers] = useState<DynamicSticker[]>([]);

  // Custom Cursor Tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleView = () => {
    setView(view === ViewState.HOME ? ViewState.PORTFOLIO : ViewState.HOME);
  };

  const addRandomSticker = () => {
    const colors = ['#FF00FF', '#FFFF00', '#00FFFF', '#FF0055', '#00FF00'];
    const type = Math.random() > 0.5 ? 'star' : 'lightning';
    
    // Random position within window bounds (with some padding)
    const x = Math.random() * (window.innerWidth - 100) + 50;
    const y = Math.random() * (window.innerHeight - 100) + 50;
    
    const newSticker: DynamicSticker = {
      id: Date.now(),
      type: type,
      x,
      y,
      rotate: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    setExtraStickers(prev => [...prev, newSticker]);
  };

  return (
    <div className="min-h-screen bg-white bg-dot-pattern text-black overflow-x-hidden relative">
      
      {/* Decorative Floating Elements (The Playground) */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
         {/* Top Left Star (Default) */}
        <Sticker initialX={50} initialY={100} delay={0.2} rotate={-15}>
           <StarSticker color="#FF00FF" />
        </Sticker>
        
        {/* Right Middle Lightning (Default) */}
        <Sticker initialX={window.innerWidth - 150} initialY={300} delay={0.4} rotate={15}>
          <LightningSticker color="#FFFF00" />
        </Sticker>

        {/* Dynamically Added Stickers */}
        {extraStickers.map(sticker => (
          <Sticker key={sticker.id} initialX={sticker.x} initialY={sticker.y} rotate={sticker.rotate}>
            {sticker.type === 'star' ? (
              <StarSticker color={sticker.color} />
            ) : (
              <LightningSticker color={sticker.color} />
            )}
          </Sticker>
        ))}

        {/* Bottom Left Circle (View Toggle) */}
        <Sticker initialX={100} initialY={window.innerHeight - 200} delay={0.6}>
           <div className="w-24 h-24 bg-blue-500 rounded-full border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] cursor-pointer hover:scale-105 transition-transform pointer-events-auto">
             <span className="font-bold text-white font-mono text-center leading-none" onClick={toggleView}>CLICK<br/>ME</span>
           </div>
        </Sticker>
      </div>

      {/* Navigation Pill */}
      <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[60]">
        <div className="bg-white border-2 border-black rounded-full px-2 py-2 shadow-[4px_4px_0px_0px_#000] flex gap-2 items-center">
            <button 
              onClick={() => setView(ViewState.HOME)}
              className={`p-3 rounded-full border-2 border-transparent transition-all ${view === ViewState.HOME ? 'bg-yellow-400 border-black' : 'hover:bg-gray-100'}`}
              title="Profile"
            >
              <User size={20} />
            </button>
            <button 
               onClick={() => setView(ViewState.PORTFOLIO)}
               className={`p-3 rounded-full border-2 border-transparent transition-all ${view === ViewState.PORTFOLIO ? 'bg-pink-500 text-white border-black' : 'hover:bg-gray-100'}`}
               title="Portfolio"
            >
              <LayoutGrid size={20} />
            </button>
            
            <div className="w-px h-8 bg-gray-300 mx-1"></div>
            
            <button
              onClick={addRandomSticker}
              className="p-3 rounded-full border-2 border-black bg-green-400 hover:bg-green-300 transition-all hover:scale-110 active:scale-95"
              title="Add Ornament (Chaos Mode)"
            >
              <Plus size={20} />
            </button>
        </div>
      </nav>

      {/* Main Layout Grid */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Header / Marquee */}
        <header className="relative pt-6 pb-2">
            <div className="absolute top-6 right-6 z-50">
                <div className="bg-yellow-400 border-2 border-black px-4 py-2 font-bold font-mono text-sm shadow-[4px_4px_0px_0px_#000] transform rotate-2 hover:rotate-0 transition-transform cursor-pointer">
                    {SITE_CONFIG.navigation.availableBadge}
                </div>
            </div>
            
            <div className="container mx-auto px-4 flex justify-between items-end mb-8 mt-12">
               <div className="relative">
                  <div className="bg-blue-600 text-white text-xs px-2 py-1 inline-block transform -rotate-2 border border-black mb-2">
                    {SITE_CONFIG.profile.tagline}
                  </div>
                  <h1 className="text-6xl md:text-9xl font-black font-display tracking-tighter text-[#222] uppercase select-none">
                    {SITE_CONFIG.profile.name}
                  </h1>
               </div>
               <div className="hidden md:block">
                  <div className="w-32 h-32 bg-black rounded-full text-white flex items-center justify-center font-mono text-xs animate-spin-slow border-2 border-dashed border-white ring-4 ring-black">
                     EST. {new Date().getFullYear()}
                  </div>
               </div>
            </div>

            <Marquee text={SITE_CONFIG.navigation.marqueeTop} />
        </header>

        {/* Dynamic Content Area */}
        <main className="flex-grow flex items-center justify-center p-4 min-h-[600px]">
          <AnimatePresence mode="wait">
            
            {view === ViewState.HOME ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                className="flex flex-col md:flex-row items-center gap-12"
              >
                  {/* Big Abstract Shapes Background for Home */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 opacity-10 pointer-events-none">
                     <svg width="600" height="600" viewBox="0 0 200 200">
                        <path fill="#FF00FF" d="M45.7,-76.3C58.9,-69.3,69.1,-55.5,76.6,-40.8C84.1,-26.1,88.8,-10.5,86.3,4.2C83.8,18.9,74.1,32.7,63.7,44.7C53.3,56.7,42.2,67,29.3,73.6C16.4,80.2,1.7,83.1,-12.3,81.4C-26.3,79.7,-39.6,73.4,-51.7,64.3C-63.8,55.2,-74.7,43.3,-81.3,29.1C-87.9,14.9,-90.2,-1.6,-85.4,-16.2C-80.6,-30.8,-68.7,-43.5,-55.8,-50.7C-42.9,-57.9,-29,-59.6,-16.1,-60.7C-3.2,-61.8,8.7,-62.3,32.5,-83.3" transform="translate(100 100)" />
                     </svg>
                  </div>

                  <ProfileCard onEnter={toggleView} />

                  <div className="hidden md:block max-w-sm">
                      <div className="bg-white border-2 border-black p-6 shadow-[8px_8px_0px_0px_#000] rotate-1">
                          <div className="flex items-center gap-2 mb-4 border-b-2 border-black pb-2">
                              <Zap size={20} className="fill-yellow-400" />
                              <h2 className="font-bold font-mono">{SITE_CONFIG.profile.bio.title}</h2>
                              <div className="ml-auto flex gap-1">
                                  <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
                                  <div className="w-3 h-3 rounded-full bg-yellow-400 border border-black"></div>
                              </div>
                          </div>
                          <p className="font-mono text-sm leading-relaxed mb-4">
                              Welcome to my digital garden. This isn't just a portfolio—it's a personal vault of visual experiments, designs, and multimedia chaos. 
                          </p>
                          <p className="font-mono text-sm font-bold bg-pink-200 inline-block px-1">
                              Drag stuff around!
                          </p>
                      </div>
                  </div>
              </motion.div>
            ) : (
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                className="w-full max-w-6xl"
              >
                  <div className="flex justify-between items-end mb-8 border-b-4 border-black pb-4">
                     <h2 className="text-4xl md:text-6xl font-black font-display uppercase italic">Selected Works</h2>
                     <span className="font-mono bg-black text-white px-2 py-1 text-sm">INDEX 01-0{SITE_CONFIG.projects.length}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {SITE_CONFIG.projects.map((project, index) => (
                          <div key={project.id} className="group relative bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#ff0055] transition-all duration-300">
                              <div className="absolute -top-3 -right-3 bg-yellow-400 border-2 border-black w-10 h-10 flex items-center justify-center font-bold font-mono z-20 group-hover:rotate-12 transition-transform">
                                  0{index + 1}
                              </div>
                              
                              <div className="h-64 border-2 border-black mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                                  <div className="absolute inset-0 bg-blue-500 opacity-20 mix-blend-multiply pointer-events-none group-hover:opacity-0 transition-opacity"></div>
                                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                              </div>

                              <div className="flex justify-between items-start">
                                  <div>
                                      <span className="text-xs font-mono bg-blue-100 px-2 py-1 border border-black mb-2 inline-block">
                                        {project.category}
                                      </span>
                                      <h3 className="text-2xl font-black font-display uppercase">{project.title}</h3>
                                      <p className="text-sm font-mono mt-1 text-gray-600">{project.description}</p>
                                  </div>
                                  <a href={project.link || "#"} className="bg-black text-white p-2 hover:bg-pink-500 transition-colors">
                                      <ArrowUpRight size={24} />
                                  </a>
                              </div>
                          </div>
                      ))}
                  </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="w-full bg-white border-t-2 border-black py-4 mt-12 relative z-20">
             <Marquee text={SITE_CONFIG.navigation.marqueeBottom} direction="right" className="bg-transparent border-none py-0 text-sm" />
             <div className="container mx-auto px-4 flex justify-between items-center mt-4">
                 <span className="font-black font-display text-xl">DKT</span>
                 <div className="flex gap-4 font-mono text-xs font-bold uppercase">
                     {SITE_CONFIG.navigation.links.map((link, idx) => (
                        <a key={idx} href={link.url} className="hover:underline hover:text-pink-600">{link.name}</a>
                     ))}
                 </div>
                 <div className="bg-black text-yellow-400 font-mono text-xs px-2 py-1 hidden sm:block">
                    {SITE_CONFIG.profile.location} • {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </div>
             </div>
        </footer>

      </div>
    </div>
  );
};

export default App;