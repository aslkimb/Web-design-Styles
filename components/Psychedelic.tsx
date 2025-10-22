
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Psychedelic: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/psychedelic')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <style>{`
        @keyframes psychedelic-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-psychedelic-bg {
          background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
          background-size: 400% 400%;
          animation: psychedelic-bg 15s ease infinite;
        }
        @keyframes text-flow {
          0% { transform: translateY(0px) skewX(0deg); }
          25% { transform: translateY(-5px) skewX(5deg); }
          75% { transform: translateY(5px) skewX(-5deg); }
          100% { transform: translateY(0px) skewX(0deg); }
        }
        .animate-text-flow {
          animation: text-flow 8s ease-in-out infinite;
        }
      `}</style>
      <div className="absolute inset-0 animate-psychedelic-bg"></div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-4 animate-text-flow" style={{ fontFamily: 'Arial, Helvetica, sans-serif', textShadow: '0 0 10px rgba(0,0,0,0.5), 0 0 20px rgba(255,255,255,0.5)' }}>
            Psychedelic
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-100 font-semibold" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
            A mind-bending style from the 60s, defined by swirling colors, distorted visuals, and a complete departure from rigid structure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative p-6 bg-white/20 backdrop-blur-md border-4 border-white/50" style={{ clipPath: 'polygon(0 10%, 100% 0, 100% 90%, 0 100%)' }}>
                <h3 className="text-3xl font-bold text-white mb-2">Cosmic Card</h3>
                <p className="text-gray-200 mb-4">Elements bend and flow, creating a dynamic and immersive user experience.</p>
                <button className="bg-gradient-to-r from-pink-500 to-yellow-500 text-white font-bold py-2 px-6 transition-all hover:scale-110 hover:rotate-[-3deg] shadow-lg">
                    Expand Your Mind
                </button>
            </div>
            
             <div className="relative p-8 bg-black/30 backdrop-blur-sm rounded-[50%]">
                <img src="https://picsum.photos/id/1056/400/400" alt="Psychedelic pattern" className="w-full h-full object-cover rounded-[50%] opacity-80" style={{ filter: 'hue-rotate(180deg) saturate(200%) contrast(1.5)' }}/>
                <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-white text-4xl font-black" style={{ textShadow: '2px 2px #e73c7e'}}>TRIPPY</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Psychedelic;