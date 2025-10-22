
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Postmodernism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/postmodernism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-teal-200 overflow-hidden" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/subtle-zebra-3d.png')" }}>
      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-black inline-block bg-yellow-300 p-4 transform -rotate-2">
            Postmodernism
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-black mt-4 bg-white/50 p-2">
            A reaction against modernism's strict rules. It's eclectic, colorful, and playful, mixing styles and prioritizing form and ornamentation.
          </p>
        </div>

        <div className="relative h-[500px] w-full">
          {/* Element 1: Card */}
          <div className="absolute top-10 left-5 w-3/5 p-6 bg-pink-400 border-4 border-black z-20">
            <h3 className="text-3xl font-bold font-serif mb-2">Memphis Style UI</h3>
            <p className="text-black mb-4">
              Function follows form. Elements are decorative, using bright colors and geometric shapes in unconventional ways.
            </p>
            <button className="bg-yellow-300 text-black font-bold py-2 px-6 border-2 border-black transition-all hover:bg-blue-500 hover:rotate-3">
              Button!
            </button>
          </div>
          
          {/* Element 2: Geometric Shapes */}
          <div className="absolute top-5 right-5 w-48 h-48 bg-blue-500 rounded-full border-4 border-black z-10"></div>
          <div className="absolute bottom-20 right-10 w-64 h-32 bg-transparent border-8 border-black z-0 transform rotate-12" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #000, #000 10px, #fff 10px, #fff 20px)'
          }}></div>

          {/* Element 3: Text */}
          <p className="absolute bottom-10 left-10 text-6xl text-white font-['Courier_New',_monospace] z-30" style={{ WebkitTextStroke: '2px black' }}>
            IRONY
          </p>
        </div>
      </div>
    </div>
  );
};

export default Postmodernism;