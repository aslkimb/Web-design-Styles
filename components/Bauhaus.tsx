
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Bauhaus: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/bauhaus')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen bg-stone-100 py-12 px-4 sm:px-6 lg:px-8 font-['Montserrat',_sans-serif]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-4">Bauhaus</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-700">
            A design philosophy where form follows function. It emphasizes primary colors, geometric shapes, and a rational, functional approach to art and design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-96">
            <div className="absolute top-0 left-10 w-48 h-48 bg-yellow-400 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-32 bg-red-600"></div>
            <div className="absolute top-20 right-0 w-40 h-40 border-8 border-blue-600 transform rotate-45"></div>
            <div className="absolute bottom-10 right-20 w-0 h-0 border-l-[60px] border-l-transparent border-b-[100px] border-b-black border-r-[60px] border-r-transparent"></div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Functional Forms</h2>
            <p className="text-center text-gray-600">
              Objects are stripped to their basic elements. The design is clean, industrial, and without ornamentation.
            </p>
            <button className="w-full bg-black text-white font-bold uppercase py-4 tracking-widest transition-all hover:bg-gray-800 hover:scale-105">
              Submit
            </button>
            <input 
              type="text" 
              placeholder="Primary Text Field"
              className="w-full bg-transparent border-b-4 border-gray-400 py-2 focus:outline-none focus:border-red-600 transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bauhaus;