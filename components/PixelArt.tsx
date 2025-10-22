
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const PixelArt: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/pixel-art')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const pixelatedStyle = { fontFamily: "'Press Start 2P', cursive", imageRendering: 'pixelated' as const };

  return (
    <div className="w-full min-h-screen bg-[#222034] py-12 px-4 sm:px-6 lg:px-8 text-white" style={pixelatedStyle}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-[#ff004d] mb-4" style={{ textShadow: '3px 3px 0px #73eff7' }}>Pixel Art</h1>
          <p className="max-w-2xl mx-auto text-sm text-gray-300 leading-6">
            A retro aesthetic inspired by 8-bit and 16-bit video games. It's characterized by blocky shapes, a limited color palette, and a lack of anti-aliasing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-[#333c57] border-4 border-[#566c86] p-4 space-y-4">
            <h3 className="text-xl text-[#73eff7] text-center">UI Elements</h3>
            <p className="text-xs text-center">Health: <span className="text-red-500">|||||</span><span className="text-gray-600">|||||</span></p>
            <p className="text-xs text-center">Mana:   <span className="text-blue-500">|||||||</span><span className="text-gray-600">|||</span></p>
            <div className="flex space-x-4">
               <button className="flex-1 bg-[#ff004d] text-white py-3 px-4 border-b-4 border-red-800 hover:bg-red-500 active:border-b-0 active:mt-1">
                Attack
              </button>
               <button className="flex-1 bg-[#73eff7] text-black py-3 px-4 border-b-4 border-cyan-800 hover:bg-cyan-300 active:border-b-0 active:mt-1">
                Defend
              </button>
            </div>
          </div>

          <div className="bg-[#333c57] border-4 border-[#566c86] p-1">
            <div className="border-2 border-[#222034] p-4">
              <div className="flex items-start space-x-4">
                <img src="https://api.dicebear.com/8.x/pixel-art/svg?seed=gemini&scale=150" alt="Pixel Art Character" className="w-16 h-16 bg-gray-700 border-2 border-gray-500"/>
                <div>
                  <h3 className="text-lg text-yellow-400">Hero</h3>
                  <p className="text-xs text-gray-300 leading-5 mt-2">This is a dialog box. Notice the sharp edges and the simple, readable text. The style is all about clarity and nostalgia.</p>
                </div>
              </div>
              <button className="w-full mt-4 text-center bg-[#566c86] py-2 hover:bg-[#43546a]">
                Continue...
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PixelArt;