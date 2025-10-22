
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const AntiDesign: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/anti-design')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/diagmonds.png')] bg-blue-500">
      <div className="relative max-w-4xl mx-auto h-[600px]">
        <h1 className="absolute top-10 left-10 text-6xl text-yellow-300 font-['Comic_Sans_MS',_cursive]" style={{ WebkitTextStroke: '2px red' }}>
          Anti-Design
        </h1>

        <p className="absolute top-24 right-5 w-1/2 bg-green-400 p-4 border-4 border-dashed border-red-500 font-serif text-lg z-10">
          A style that intentionally breaks traditional design principles. It's chaotic, jarring, and challenges our ideas of what is "good" design.
        </p>

        <marquee className="absolute top-1/2 w-full text-4xl text-white font-bold bg-purple-600 py-2">
          THIS IS A MARQUEE! CONVENTIONS ARE MEANT TO BE BROKEN!
        </marquee>
        
        <div className="absolute bottom-20 left-10 w-64 h-48 bg-pink-500 p-4 transform rotate-[-8deg]">
           <h3 className="font-['Courier_New',_monospace] text-xl">A Card?</h3>
           <p className="text-sm mt-2">Maybe. Does it matter? This layout is intentionally difficult to navigate. The goal isn't usability, it's provocation.</p>
        </div>
        
        <img src="https://picsum.photos/id/40/300/200" alt="Random" className="absolute bottom-10 right-20 w-48 border-8 border-yellow-300 z-20"/>
        
        <button className="absolute bottom-5 left-1/2 -translate-x-1/2 w-48 h-16 bg-orange-500 text-2xl font-black hover:bg-yellow-300 hover:text-blue-600">
          DON'T CLICK
        </button>

        <div className="absolute top-10 right-10 text-9xl text-green-300 opacity-50 font-['Times_New_Roman',_serif] select-none">
          NOISE
        </div>
      </div>
    </div>
  );
};

export default AntiDesign;