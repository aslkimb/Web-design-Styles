
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const PopArt: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/pop-art')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Bangers', cursive", WebkitTextStroke: '2px black', letterSpacing: '0.1em' };
  const benDayDotsStyle = {
    backgroundImage: 'radial-gradient(circle at center, rgba(0,0,0,0.2) 2px, transparent 0)',
    backgroundSize: '15px 15px',
  };

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-yellow-300 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl text-red-500" style={headingStyle}>
            POP ART!
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-black font-bold mt-2">
            Inspired by comic books and advertising of the 1950s, this style is defined by bold colors, irony, and appropriation of mass-media imagery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative bg-blue-500 p-6 border-8 border-black transform -rotate-2">
            <img 
              src="https://picsum.photos/id/1025/500/300" 
              alt="Dog" 
              className="w-full border-4 border-black"
              style={{ filter: 'saturate(200%) contrast(150%)' }}
            />
            <div className="absolute -top-8 -right-8 bg-yellow-300 p-4 border-4 border-black transform rotate-6">
              <p className="text-2xl font-bold" style={{ fontFamily: "'Bangers', cursive" }}>WOW!</p>
            </div>
          </div>
          
          <div className="bg-white p-6 border-8 border-black space-y-4" style={benDayDotsStyle}>
            <h3 className="text-3xl text-white text-center" style={headingStyle}>ACTION PACKED UI</h3>
            <p className="text-black bg-white/80 p-2 font-semibold">
              Elements are flat and graphic. Thick black outlines and vibrant, primary colors create a look that leaps off the page.
            </p>
            <button className="w-full bg-red-500 text-yellow-300 font-bold py-3 px-4 border-4 border-black shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] active:shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] transition-all">
              CLICK ME!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopArt;