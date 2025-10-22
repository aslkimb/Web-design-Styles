
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Glassmorphism: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/glassmorphism')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/id/12/1600/1200')] bg-cover bg-center filter blur-sm scale-110"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-500/20"></div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}>Glassmorphism</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-100" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
            This style is characterized by a frosted-glass effect on elements. It features background blur, transparency, and a subtle border to create a sense of depth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-lg">
                <img src="https://picsum.photos/seed/glass1/400/200" alt="Abstract" className="rounded-lg mb-4"/>
                <h3 className="text-xl font-bold text-white mb-2">Frosted Card</h3>
                <p className="text-gray-200 mb-4">The background appears through the element, but blurred and tinted.</p>
                <button className="bg-white/30 text-white font-bold py-2 px-4 rounded-lg border border-white/40 transition-all hover:bg-white/40 hover:scale-105">
                    Explore
                </button>
            </div>
            
            <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-white font-mono text-sm shadow-md">
                    <p>&gt; Connected to server...</p>
                    <p>&gt; <span className="text-green-300">Authentication successful!</span></p>
                    <p>&gt; Welcome, user.</p>
                </div>
                
                 <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-lg">
                    <h3 className="text-2xl font-bold text-center text-white mb-4">Login Form</h3>
                    <input type="email" placeholder="Email" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 mb-4 transition-transform hover:scale-[1.02]" />
                    <input type="password" placeholder="Password" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 mb-4 transition-transform hover:scale-[1.02]" />
                    <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-2 px-4 rounded-lg transition-all hover:shadow-xl hover:scale-105">
                      Sign In
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Glassmorphism;