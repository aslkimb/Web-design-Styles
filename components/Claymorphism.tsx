
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Claymorphism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/claymorphism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const clayStyle = "rounded-3xl transition-all duration-300";
  const clayShadow = "shadow-[7px_7px_15px_#bebebe,_-7px_-7px_15px_#ffffff]";
  const clayShadowInset = "shadow-[inset_7px_7px_15px_#bebebe,_inset_-7px_-7px_15px_#ffffff]";
  
  const bgColor = "bg-[#e0e0e0]";

  return (
    <div className={`w-full min-h-screen ${bgColor} py-12 px-4 sm:px-6 lg:px-8 font-sans`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Claymorphism</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            A lighthearted style featuring rounded, "clay-like" elements. It uses inner and outer shadows to create a soft, 3D look that appears inflated and friendly.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 gap-8 items-center ${bgColor} ${clayShadow} p-8 rounded-[40px]`}>
          <div className="space-y-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-gray-800">Fluffy Buttons</h3>
            <div className="flex items-center justify-center space-x-6">
              <button className={`${clayStyle} ${clayShadow} hover:shadow-[9px_9px_18px_#b9b9b9,_-9px_-9px_18px_#ffffff] hover:scale-105 active:${clayShadowInset} p-5`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <button className={`${clayStyle} ${clayShadow} hover:shadow-[9px_9px_18px_#b9b9b9,_-9px_-9px_18px_#ffffff] hover:scale-105 active:${clayShadowInset} px-10 py-5 text-lg font-semibold text-gray-700`}>
                Click me!
              </button>
            </div>
            <input 
              type="text" 
              placeholder="Soft input..."
              className={`w-full ${bgColor} ${clayShadowInset} rounded-2xl px-5 py-4 text-gray-700 placeholder-gray-500 focus:outline-none`}
            />
          </div>
          
          <div className={`${bgColor} ${clayShadow} ${clayStyle} p-6 space-y-4`}>
            <div className={`${bgColor} ${clayShadowInset} aspect-video rounded-2xl flex items-center justify-center`}>
              <p className="text-gray-500 font-medium">Image goes here</p>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Clay Card</h3>
            <p className="text-gray-600">This card feels soft and protrudes from the background in a playful manner.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Claymorphism;