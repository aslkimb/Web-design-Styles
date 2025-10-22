
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const FlatDesign: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/flat')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">Flat Design</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            A minimalist design language that emphasizes usability. It features clean, open space, crisp edges, bright colours and two-dimensional illustrations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-white p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Simple Card</h3>
              <p className="text-gray-600 mb-4">No shadows, no gradients. Just clean lines and solid colors.</p>
              <button className="bg-blue-500 text-white font-bold py-2 px-4 transition-all hover:bg-blue-600 transform hover:scale-105">
                Learn More
              </button>
            </div>
            <div className="bg-teal-400 p-6">
              <h3 className="text-xl font-bold text-white mb-2">Vibrant Colors</h3>
              <p className="text-white mb-4">A bright and bold color palette is a hallmark of flat design.</p>
              <button className="bg-white text-teal-500 font-bold py-2 px-4 transition-all hover:bg-gray-100 transform hover:scale-105">
                Get Started
              </button>
            </div>
          </div>

          <div className="bg-white p-6 space-y-4">
            <h3 className="text-2xl font-bold text-center text-gray-800">UI Elements</h3>
            <div>
              <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" placeholder="John Doe" className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500" />
            </div>
            <div className="flex space-x-4">
               <button className="flex-1 bg-red-500 text-white font-bold py-3 px-4 transition-all hover:bg-red-600 transform hover:scale-105">
                Submit
              </button>
               <button className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 px-4 transition-all hover:bg-gray-300 transform hover:scale-105">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlatDesign;