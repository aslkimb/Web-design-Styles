
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Y2K: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/y2k')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Orbitron', sans-serif" };

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-800">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-800 to-cyan-600 opacity-60"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{...headingStyle, textShadow: '0 0 10px #0ff, 0 0 20px #0ff'}}>
            Y2K AESTHETIC
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-cyan-200">
            A blend of tech optimism and pop-culture, this style features glossy surfaces, translucent plastics, and a futuristic, cyber-inspired vibe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-cyan-300/50 p-6 shadow-2xl space-y-4">
            <h3 className="text-2xl font-bold text-cyan-300" style={headingStyle}>GEL UI CARD</h3>
            <p className="text-gray-200">
              Buttons and containers have a bubbly, gel-like appearance. Gradients and shiny highlights are common.
            </p>
            <button className="w-full bg-gradient-to-br from-pink-500 to-purple-600 text-white font-bold py-3 px-4 rounded-full border-2 border-white/50 shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:scale-105 transition-transform">
              DOWNLOAD.EXE
            </button>
          </div>
          
          <div className="flex flex-col items-center space-y-6">
            <div className="p-4 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl border-2 border-gray-500 shadow-lg">
                <img src="https://picsum.photos/id/1/300/200" alt="tech" className="rounded-md opacity-80"/>
            </div>
            <div className="flex space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-200 rounded-full flex items-center justify-center border-2 border-white/50 text-3xl">💿</div>
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-200 rounded-full flex items-center justify-center border-2 border-white/50 text-3xl">📟</div>
                <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-orange-200 rounded-full flex items-center justify-center border-2 border-white/50 text-3xl">📞</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Y2K;