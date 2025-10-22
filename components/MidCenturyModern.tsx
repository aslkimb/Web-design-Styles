
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const MidCenturyModern: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/mid-century-modern')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const fontStyle = { fontFamily: "'Poppins', sans-serif" };

  return (
    <div className="w-full min-h-screen bg-[#f3f0e8] py-12 px-4 sm:px-6 lg:px-8" style={fontStyle}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#3d3d3d] mb-4">Mid-Century Modern</h1>
          <p className="max-w-2xl mx-auto text-lg text-[#5a5a5a]">
            A style from the mid-20th century known for its simplicity, functionality, and connection to nature. It features clean lines, gentle organic curves, and minimal ornamentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white p-6 shadow-lg rounded-lg space-y-4">
            <h3 className="text-2xl font-bold text-center text-[#3d3d3d]">Functional & Clean UI</h3>
            <div>
              <label htmlFor="mcm-search" className="text-sm font-bold text-[#5a5a5a]">Search</label>
              <input type="text" id="mcm-search" className="mt-1 block w-full px-4 py-3 bg-gray-100 border-2 border-transparent focus:border-[#d9a443] focus:outline-none rounded-md" />
            </div>
            <div className="flex space-x-4">
              <button className="flex-1 bg-[#d9a443] text-white font-bold py-3 px-4 rounded-md transition-all hover:bg-[#c2913a] hover:-translate-y-1">
                Submit
              </button>
              <button className="flex-1 bg-transparent text-[#5a5a5a] font-bold py-3 px-4 border-2 border-[#5a5a5a] rounded-md transition-all hover:bg-[#5a5a5a] hover:text-white hover:-translate-y-1">
                Cancel
              </button>
            </div>
          </div>

          <div className="bg-[#5a8279] p-6 rounded-lg text-white shadow-lg">
            <img src="https://picsum.photos/id/1068/500/300" alt="Chair" className="w-full rounded-md mb-4"/>
            <h3 className="text-xl font-bold mb-2">Organic Forms</h3>
            <p className="opacity-90">
              Inspired by nature, this style avoids strict geometry in favor of flowing lines and curves, creating a softer, more human feel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MidCenturyModern;