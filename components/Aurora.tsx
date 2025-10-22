
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Aurora: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/aurora')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <style>{`
        @keyframes aurora-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-aurora-bg {
          background: linear-gradient(-45deg, #4c1d95, #be185d, #b91c1c, #065f46);
          background-size: 400% 400%;
          animation: aurora-bg 20s ease infinite;
        }
      `}</style>
      <div className="absolute inset-0 animate-aurora-bg"></div>
      <div className="absolute inset-0 bg-black/30"></div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ textShadow: '0 0 15px rgba(255,255,255,0.5), 0 0 25px rgba(255,255,255,0.3)' }}>
            Aurora / Gradientism
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-200" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
            An ethereal style characterized by soft, shifting, and colorful gradients, creating a dreamy and atmospheric user experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">Luminous Card</h3>
                <p className="text-gray-200">UI elements are often translucent, allowing the vibrant background to create a sense of depth and light.</p>
                <div className="flex space-x-4 pt-2">
                  <button className="flex-1 bg-white/20 text-white font-bold py-2 px-4 rounded-lg border border-white/30 transition-all hover:bg-white/30 hover:scale-105">
                      Shine
                  </button>
                  <button className="flex-1 bg-transparent text-white font-bold py-2 px-4 rounded-lg border border-white/30 transition-all hover:bg-white/10">
                      Glow
                  </button>
                </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl space-y-4">
              <h3 className="text-2xl font-bold text-center text-white mb-4">Subscribe</h3>
              <input type="email" placeholder="Enter your email" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50" />
              <button className="w-full bg-gradient-to-r from-pink-500/80 to-purple-600/80 text-white font-bold py-3 px-4 rounded-lg transition-all hover:shadow-xl hover:scale-105 hover:from-pink-500 hover:to-purple-600">
                Join the Cosmos
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Aurora;