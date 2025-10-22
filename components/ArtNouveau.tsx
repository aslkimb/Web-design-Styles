
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const ArtNouveau: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/art-nouveau')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Yeseva One', cursive" };

  const Flourish = ({ className }: { className?: string }) => (
    <svg className={`absolute w-32 h-32 text-emerald-800/20 ${className}`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50,5 C20,20 20,80 50,95 S80,80 80,50 C80,20 60,10 50,5" stroke="currentColor" strokeWidth="2" />
      <path d="M50,5 C40,25 40,75 50,95" stroke="currentColor" strokeWidth="1" />
      <path d="M50,5 C60,25 60,75 50,95" stroke="currentColor" strokeWidth="1" />
    </svg>
  );

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[#f5f5f0] text-[#4d4c4a] overflow-hidden">
      <Flourish className="top-10 -left-10" />
      <Flourish className="bottom-10 -right-10 transform scale-x-[-1]" />
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl text-emerald-900 mb-4" style={headingStyle}>
            Art Nouveau
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-stone-600">
            An ornamental style from the late 19th century inspired by the dynamic, flowing forms of nature, such as plants, flowers, and insects.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3 bg-white/70 p-6 border border-emerald-800/30 rounded-[40px_10px_40px_10px] shadow-lg space-y-4">
            <h3 className="text-3xl text-emerald-900" style={headingStyle}>Organic Forms</h3>
            <p className="text-stone-700 leading-relaxed">
              Rejecting rigid lines, this style uses asymmetrical "whiplash" curves to create a sense of movement and life. Elements feel handcrafted and integrated.
            </p>
            <button className="bg-emerald-800 text-white font-bold py-2 px-8 rounded-full transition-all hover:bg-emerald-700 hover:scale-105 mt-2">
              Explore
            </button>
          </div>
          
          <div className="md:col-span-2 p-2 border border-emerald-800/30 rounded-[10px_40px_10px_40px] shadow-lg">
             <img src="https://picsum.photos/id/1078/400/500" alt="Flower" className="w-full rounded-[8px_32px_8px_32px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtNouveau;