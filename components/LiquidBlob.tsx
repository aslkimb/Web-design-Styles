
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Blob = ({ className, path }: { className: string, path: string }) => (
  <div className={`absolute ${className}`}>
    <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" width="100%" id="blobSvg">
      <path d={path} fill="currentColor"></path>
    </svg>
  </div>
);

const LiquidBlob: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/liquid-blob')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="relative w-full min-h-screen bg-rose-50 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <Blob
        className="-top-40 -left-40 w-[500px] h-[500px] text-purple-200/80"
        path="M441.2,324.4Q410,400,329.8,449.6Q249.5,500,165.2,460.2Q81,420.5,55.8,335.2Q30.5,250,56.5,166.8Q82.5,83.5,166.2,56.8Q250,30,325.2,55.2Q400.5,80.5,432.2,165.2Q464,250,441.2,324.4Z"
      />
      <Blob
        className="-bottom-40 -right-40 w-[600px] h-[600px] text-teal-200/70"
        path="M428.3,354.9Q370.5,459.8,258.8,467.4Q147,475,81.8,369.5Q16.5,264,81.8,162Q147,60,258.8,51.8Q370.5,43.5,423.8,146.8Q477,250,428.3,354.9Z"
      />

      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Liquid / Blob Design</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            This trend moves away from rigid, geometric shapes and embraces organic, flowing forms. It adds a sense of dynamism and personality to the design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
             <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-pink-400 to-red-400 rounded-full opacity-80"></div>
             <h3 className="text-2xl font-bold text-gray-800 mb-4 relative z-10">Organic Card</h3>
             <p className="text-gray-600 mb-6 relative z-10">The layout feels less constrained and more fluid, with soft corners and flowing background elements.</p>
             <button className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold py-3 px-6 rounded-full transition-all hover:shadow-xl hover:scale-105 relative z-10">
                Dive In
             </button>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-4">
             <h3 className="text-2xl font-bold text-center text-gray-800">Dynamic UI</h3>
             <p className="text-center text-gray-600">Forms and buttons can also adopt these soft, inviting shapes.</p>
             <input type="text" placeholder="Your name" className="w-full bg-gray-100 border-2 border-transparent focus:border-purple-400 rounded-full px-5 py-3 text-gray-700 focus:outline-none transition-all hover:scale-[1.02]" />
             <button className="w-full bg-teal-400 text-white font-bold py-3 px-6 rounded-full transition-all hover:bg-teal-500 hover:shadow-lg">
                Subscribe
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiquidBlob;