
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Collage: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/collage')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen bg-amber-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 relative z-30">
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-800 mb-4 font-serif">Collage Style</h1>
          <p className="max-w-2xl mx-auto text-lg text-stone-600">
            A creative, scrapbook-like layout that combines images, text, and illustrations in an overlapping, seemingly chaotic, yet artistic manner.
          </p>
        </div>

        <div className="relative h-[600px] w-full">
          {/* Element 1: Large background image */}
          <div className="absolute top-10 left-10 w-3/5 h-3/5 transform -rotate-3 shadow-xl">
             <img src="https://picsum.photos/id/1015/800/600" alt="Landscape" className="w-full h-full object-cover border-8 border-white"/>
          </div>

          {/* Element 2: Text block */}
          <div className="absolute top-5 right-5 w-2/5 p-6 bg-white shadow-lg transform rotate-2 z-20">
            <h3 className="text-2xl font-bold font-serif text-stone-800 mb-2">Explore the World</h3>
            <p className="text-stone-600">This layout breaks the grid, layering elements to create a rich, textured experience.</p>
          </div>
          
          {/* Element 3: Smaller polaroid-style image */}
          <div className="absolute bottom-10 right-20 w-1/3 bg-white p-3 pb-12 shadow-2xl transform rotate-6 z-30">
             <img src="https://picsum.photos/id/1040/400/300" alt="Castle" className="w-full h-full object-cover"/>
             <p className="absolute bottom-3 left-3 font-mono text-sm text-stone-700">A journey of a thousand miles.</p>
          </div>

           {/* Element 4: Shape */}
           <div className="absolute bottom-20 left-5 w-48 h-48 bg-teal-300 rounded-full z-0 transform-gpu opacity-70"></div>

           {/* Element 5: Button */}
           <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40">
               <button className="bg-red-500 text-white font-bold py-4 px-8 text-lg transform hover:scale-110 transition-transform shadow-lg border-4 border-red-300">
                   Start Your Adventure
               </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Collage;