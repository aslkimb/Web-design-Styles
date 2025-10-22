
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const SwissStyle: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/swiss-style')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 font-['Helvetica',_sans-serif] text-black">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Swiss Style</h1>
          <p className="text-lg text-gray-700">
            Also known as the International Typographic Style, it emphasizes cleanliness, readability, and objectivity through grid-based design and sans-serif typography.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-4">
            <h2 className="text-3xl font-bold mb-4">Helvetica</h2>
            <p className="text-gray-600 leading-relaxed">
              The quintessential typeface of Swiss design. It's neutral, clear, and highly legible, making it perfect for objective communication.
            </p>
          </div>
          <div className="col-span-12 md:col-span-8 bg-red-600 text-white p-8">
            <h3 className="text-4xl font-bold leading-tight">
              Grid System is Key
            </h3>
            <p className="mt-4 opacity-90">
              A structured grid provides the foundation for the entire layout, ensuring a clear and organized presentation of information.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-8">
                 <img src="https://picsum.photos/id/1080/800/600" alt="Minimalist architecture" className="w-full" />
            </div>
            <div className="col-span-12 md:col-span-4 flex flex-col justify-between">
                <div>
                    <h4 className="text-xl font-bold">Asymmetry</h4>
                    <p className="text-gray-700 mt-2">
                        Layouts are often asymmetrical, creating a dynamic yet balanced composition.
                    </p>
                </div>
                <div className="mt-4">
                    <h4 className="text-xl font-bold">Photography</h4>
                    <p className="text-gray-700 mt-2">
                        Objective, black-and-white photography is frequently used over illustrations.
                    </p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default SwissStyle;