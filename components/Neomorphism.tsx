
import React, { useState, useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Neomorphism: React.FC = () => {
  const [isPressed, setIsPressed] = useState(false);

  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/neomorphism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);
  
  const bgColor = 'bg-slate-200';
  const raisedShadow = 'shadow-[9px_9px_16px_#c7cedb,_-9px_-9px_16px_#ffffff]';
  const insetShadow = 'shadow-[inset_7px_7px_14px_#c7cedb,_inset_-7px_-7px_14px_#ffffff]';

  const Icon = ({ path }: { path: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={path} />
    </svg>
  );

  return (
    <div className={`w-full min-h-screen ${bgColor} py-12 px-4 sm:px-6 lg:px-8 text-slate-700`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">Neomorphism</h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600">
            Also known as "Soft UI", this style creates an illusion of elements extruding from the background. It relies on subtle shadows and highlights on objects of the same color as the background.
          </p>
        </div>

        <div className={`p-8 rounded-3xl ${raisedShadow} grid md:grid-cols-2 gap-8`}>
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center text-slate-800">Interactive Elements</h3>
            <div className="flex justify-center items-center space-x-6">
              <button className={`p-4 rounded-full transition-all duration-200 ${raisedShadow} hover:scale-105 active:${insetShadow}`}>
                <Icon path="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </button>
              <button
                onMouseDown={() => setIsPressed(true)}
                onMouseUp={() => setIsPressed(false)}
                onMouseLeave={() => setIsPressed(false)}
                className={`px-8 py-4 rounded-xl font-bold text-slate-600 transition-all duration-200 ${isPressed ? insetShadow : raisedShadow} hover:scale-105`}
              >
                Click Me
              </button>
               <button className={`p-4 rounded-full transition-all duration-200 ${raisedShadow} hover:scale-105 active:${insetShadow}`}>
                <Icon path="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </button>
            </div>
            
            <div>
              <input 
                type="text" 
                placeholder="Soft input..." 
                className={`w-full ${bgColor} ${insetShadow} rounded-lg px-4 py-3 text-slate-700 placeholder-slate-500 focus:outline-none`} 
              />
            </div>
          </div>
          
          <div className={`p-6 rounded-2xl ${raisedShadow}`}>
              <div className={`aspect-video ${insetShadow} rounded-xl mb-4 flex items-center justify-center`}>
                  <p className="text-slate-500">Image Placeholder</p>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">Soft UI Card</h3>
              <p className="text-slate-600">This card appears to be part of the same surface as the background.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Neomorphism;