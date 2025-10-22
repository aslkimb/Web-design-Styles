
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const ArtDeco: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/art-deco')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Cinzel Decorative', cursive" };

  const SunburstBackground = () => (
    <div className="absolute inset-0 overflow-hidden opacity-10">
      <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] origin-center animate-spin [animation-duration:30s]">
        <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,#fef08a_0%,transparent_1.5%,transparent_5%,#fef08a_6%,transparent_7.5%,transparent_10%)]"></div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white overflow-hidden">
      <SunburstBackground />
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-yellow-300 mb-4" style={{...headingStyle, textShadow: '0 0 10px #ca8a04'}}>
            Art Deco
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            A style of luxury, glamour, and modernity from the 1920s and 30s. It's defined by symmetry, bold geometry, rich colors, and lavish ornamentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-black/50 p-6 border-2 border-yellow-500 space-y-4" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}>
            <h3 className="text-3xl text-yellow-400 text-center" style={headingStyle}>Geometric UI</h3>
            <p className="text-gray-300">
              Interfaces are built on strong lines and repeating patterns like chevrons and zig-zags.
            </p>
            <div className="space-y-4 pt-2">
              <button className="w-full bg-transparent text-yellow-400 font-bold py-3 px-4 border-2 border-yellow-400 transition-all hover:bg-yellow-400 hover:text-black hover:scale-105">
                ENTER THE SPEAKEASY
              </button>
              <button className="w-full bg-yellow-500 text-black font-bold py-3 px-4 transition-all hover:bg-yellow-400 hover:scale-105">
                SUBMIT
              </button>
            </div>
          </div>
          
          <div className="bg-black/50 p-2 border-2 border-yellow-500">
            <div className="border-2 border-yellow-500 p-4">
              <img src="https://picsum.photos/id/1075/500/300" alt="Architecture" className="w-full grayscale contrast-125 border-2 border-yellow-500" />
              <p className="text-center mt-4 text-yellow-200" style={headingStyle}>The Metropolis</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtDeco;