
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const FiftiesSixtiesModern: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/50s-60s-modern')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Righteous', cursive" };

  return (
    <div className="w-full min-h-screen bg-teal-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-10 -left-10 text-9xl text-pink-200/50 transform rotate-12 opacity-50">★</div>
      <div className="absolute bottom-10 -right-10 text-9xl text-yellow-200/50 transform -rotate-12 opacity-50">✶</div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl text-pink-500 mb-4" style={{...headingStyle, textShadow: '2px 2px 0px #fff, 4px 4px 0px rgba(0,0,0,0.1)'}}>50s & 60s Modern</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-700">
            Characterized by the optimism of the "Atomic Age," this style features space-age motifs, playful shapes, and vibrant, contrasting colors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white p-6 rounded-lg shadow-xl border-4 border-black" style={{ clipPath: 'polygon(0 0, 100% 10%, 100% 100%, 0 90%)' }}>
            <h3 className="text-3xl text-gray-800 mb-4" style={headingStyle}>Diner Jukebox UI</h3>
            <p className="text-gray-600 mb-6">
              Interfaces borrow from Googie architecture and car design, with swooping lines and a sense of motion.
            </p>
            <div className="space-y-4">
              <button className="w-full bg-pink-500 text-white font-bold py-3 px-4 rounded-full shadow-lg transition-transform hover:bg-pink-600 hover:scale-105">
                Play Song
              </button>
               <button className="w-full bg-teal-400 text-white font-bold py-3 px-4 rounded-full shadow-lg transition-transform hover:bg-teal-500 hover:scale-105">
                Next Track
              </button>
            </div>
          </div>

          <div className="bg-gray-800 text-white p-6 rounded-lg shadow-xl transform rotate-3">
             <div className="flex items-center space-x-4">
                <div className="text-6xl">🚀</div>
                <div>
                    <h3 className="text-2xl text-yellow-300" style={headingStyle}>To the Moon!</h3>
                    <p className="text-gray-300">A forward-looking style that embraced the future.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiftiesSixtiesModern;