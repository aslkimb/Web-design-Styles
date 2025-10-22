
import React, { useState, useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Skeuomorphism: React.FC = () => {
  const [toggleOn, setToggleOn] = useState(false);

  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/skeuomorphism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div 
      className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-repeat" 
      style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/wood-pattern.png')", backgroundColor: '#8a6a4a' }}
    >
      <div className="max-w-4xl mx-auto bg-[#e0d6c6] p-8 rounded-lg shadow-2xl border-4 border-black/30" style={{ boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)' }}>
        <div className="text-center mb-12 border-b-2 border-dashed border-black/20 pb-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#4a3a2a] mb-4" style={{ textShadow: '1px 1px 1px #ffffff' }}>Skeuomorphism</h1>
          <p className="max-w-2xl mx-auto text-lg text-[#5c4a3a]">
            This style makes interface objects mimic their real-world counterparts. It uses textures, shadows, and gradients to create a sense of familiarity and tangibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 flex flex-col items-center">
            <h3 className="text-2xl font-bold text-[#4a3a2a]">Realistic Controls</h3>
            <button 
              className="px-8 py-4 text-xl font-bold text-white bg-gradient-to-b from-red-600 to-red-800 rounded-full border-2 border-red-900 shadow-[0_5px_10px_rgba(0,0,0,0.4),inset_0_2px_1px_rgba(255,255,255,0.4)] transition-transform hover:-translate-y-0.5 active:shadow-[inset_0_4px_8px_rgba(0,0,0,0.6)] active:from-red-700 active:to-red-900 active:translate-y-0"
            >
              Push Me
            </button>
            <div className="flex items-center space-x-4">
              <span className="font-bold text-[#5c4a3a]">Power</span>
              <div 
                onClick={() => setToggleOn(!toggleOn)}
                className="w-24 h-12 bg-gray-700 rounded-full p-1.5 shadow-[inset_0_5px_10px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-300"
              >
                <div 
                  className={`w-9 h-9 rounded-full transition-all duration-300 transform ${toggleOn ? 'translate-x-12 bg-gradient-to-b from-green-400 to-green-600 shadow-[0_0_10px_#6effa1]' : 'translate-x-0 bg-gradient-to-b from-gray-300 to-gray-500'}`}
                  style={{ boxShadow: toggleOn ? '0 0 10px #6effa1, inset 0 1px 1px #cfffdd' : 'inset 0 1px 1px #f0f0f0' }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#fdf9f3] p-4 border-2 border-[#d3c9b8] shadow-[0_10px_20px_rgba(0,0,0,0.3)] transform -rotate-3">
            <div className="bg-white p-2 border border-gray-200">
              <img src="https://picsum.photos/id/431/400/300" alt="Polaroid" className="w-full"/>
              <p className="mt-2 text-center font-mono text-gray-700">A Digital Keepsake</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skeuomorphism;