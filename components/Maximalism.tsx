
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Maximalism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/maximalism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Lobster', cursive" };

  return (
    <div 
      className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-neutral-800"
      style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/arabesque.png')" }}
    >
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-amber-200 to-rose-200 p-8 border-8 border-double border-yellow-700 shadow-2xl">
        <div className="text-center mb-12 border-b-4 border-yellow-800/50 pb-6">
          <h1 className="text-6xl md:text-7xl text-rose-900 mb-4" style={{...headingStyle, textShadow: '2px 2px 0px #fff'}}>Maximalism</h1>
          <p className="max-w-3xl mx-auto text-lg text-rose-800 font-serif">
            Embracing complexity and richness, this style fills the space with bold colors, intricate patterns, and layered elements. "More is more."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 relative p-6 bg-white/70 border-4 border-rose-800">
            <h2 className="text-4xl text-rose-900 mb-4" style={headingStyle}>A Feast for the Eyes</h2>
            <img src="https://picsum.photos/id/1011/600/400" alt="Woman with flowers" className="w-full border-4 border-yellow-700 shadow-lg mb-4"/>
            <p className="text-rose-800 font-serif">
              Maximalism rejects the notion of empty space, opting instead for a dense, visually stimulating composition. It combines various styles, textures, and time periods to create something lavish and new.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="p-4 bg-yellow-700/80 text-white border-2 border-yellow-900">
              <h3 className="text-2xl mb-2" style={headingStyle}>Bold UI</h3>
              <p className="font-serif text-sm mb-4">Every element is an opportunity for decoration.</p>
              <button className="w-full bg-rose-800 text-amber-100 font-bold py-3 px-4 border-2 border-rose-900 transition-all hover:bg-rose-700 hover:scale-105">
                DISCOVER
              </button>
            </div>
            <div className="p-4 bg-white/70 border-2 border-rose-800">
              <img src="https://picsum.photos/id/102/300/200" alt="Mountains" className="w-full border-2 border-yellow-700"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maximalism;