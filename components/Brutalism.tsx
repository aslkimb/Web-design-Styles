
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Brutalism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/brutalism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-200 font-['Times_New_Roman',_serif]">
      <div className="max-w-4xl mx-auto bg-white border-2 border-black p-4 sm:p-6">
        <h1>Brutalism</h1>
        <p>
          Inspired by Brutalist architecture, this design style is raw, functional, and honest about its medium. It uses unstyled or minimally styled HTML elements, prioritizing content structure above all else.
        </p>
        <hr className="my-4" />
        <h2>Core Principles</h2>
        <ul>
          <li>Content is readable on all devices.</li>
          <li>Only the most robust and well-supported HTML/CSS features are used.</li>
          <li>The page is lightweight and performs quickly.</li>
          <li>It is honest and transparent about its digital nature.</li>
        </ul>
        <hr className="my-4" />
        <h3>Example Form</h3>
        <form>
          <label htmlFor="name">Name:</label><br />
          <input type="text" id="name" name="name" className="border" /><br />
          <label htmlFor="email">Email:</label><br />
          <input type="email" id="email" name="email" className="border" /><br /><br />
          <input type="submit" value="Submit" className="bg-gray-300 border p-1 hover:bg-gray-400 transition-colors" />
          <button type="reset" className="bg-gray-300 border p-1 ml-2 hover:bg-gray-400 transition-colors">Reset</button>
        </form>
        <hr className="my-4" />
        <p>
          This is a <a href="#" className="underline hover:bg-yellow-200">hyperlink</a>. It looks like a hyperlink. There are no fancy hover effects. What you see is what you get. The focus is on function, not form.
        </p>
      </div>
    </div>
  );
};

export default Brutalism;