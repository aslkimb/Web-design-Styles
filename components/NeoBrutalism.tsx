
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const NeoBrutalism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/neo-brutalism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const brutalistStyle = "border-2 border-black";
  const brutalistShadow = "shadow-[4px_4px_0px_#000000]";
  const brutalistShadowHover = "hover:shadow-[6px_6px_0px_#000000]";

  return (
    <div className="w-full min-h-screen bg-yellow-300 py-12 px-4 sm:px-6 lg:px-8 font-['Roboto_Mono',_monospace]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4 inline-block bg-white p-4 ${brutalistStyle}">Neo-Brutalism</h1>
          <p className="max-w-2xl mx-auto text-lg text-black mt-4">
            A raw, functional, and honest approach to design. It features sharp edges, high-contrast colors, and a distinct lack of ornamentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className={`bg-white p-6 ${brutalistStyle} ${brutalistShadow}`}>
            <h3 className="text-2xl font-bold text-black mb-4">Solid Card</h3>
            <p className="text-black mb-6">Elements are blocky and unapologetic. Hard shadows create a sense of depth without relying on gradients or subtle effects.</p>
            <button className={`w-full bg-pink-500 text-black font-bold py-3 px-4 ${brutalistStyle} ${brutalistShadow} ${brutalistShadowHover} transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]`}>
              ACTION
            </button>
          </div>
          
          <div className="space-y-6">
             <div className={`bg-white p-6 ${brutalistStyle} ${brutalistShadow}`}>
                <h3 className="text-xl font-bold text-center text-black mb-4">FORM</h3>
                <div>
                  <label htmlFor="brutal-name" className="text-sm font-bold text-black">NAME</label>
                  <input type="text" id="brutal-name" className={`mt-1 block w-full px-3 py-2 bg-white ${brutalistStyle} focus:outline-none focus:bg-pink-200`} />
                </div>
            </div>
            <div className={`bg-green-400 p-4 ${brutalistStyle} ${brutalistShadow}`}>
              <div className="flex justify-between items-center">
                <p className="font-bold">NOTIFICATION</p>
                <button className="font-bold text-xl transition-colors hover:bg-red-500 hover:text-white px-2">X</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeoBrutalism;