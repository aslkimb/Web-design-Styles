import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';

const LandingPage: React.FC = () => {
  const { setTheme } = useNavbarTheme();

  useEffect(() => {
    setTheme(DEFAULT_NAV_THEME);
  }, [setTheme]);

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* --- Styles & Background --- */}
      <style>{`
        @keyframes landing-bg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-landing-bg {
          background: linear-gradient(-45deg, #1e1b4b, #4c1d95, #be185d, #431407);
          background-size: 400% 400%;
          animation: landing-bg 25s ease infinite;
        }
        @keyframes text-glitch-subtle {
          5%, 65% { transform: translate(1px, 0) skew(0deg); }
          10%, 70% { transform: translate(-1px, 0) skew(0deg); }
        }
        .animate-glitch-subtle::after {
          content: attr(data-text);
          position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          left: -1px; text-shadow: 1px 0 #00fff9;
          animation: text-glitch-subtle 4s infinite linear reverse;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
      <div className="absolute inset-0 animate-landing-bg"></div>
      <div className="absolute inset-0 bg-black/40"></div>

      {/* --- Decorative Mash-up Elements --- */}
      <div className="absolute top-1/4 -left-16 w-64 h-64 text-purple-400/20 animate-float [animation-delay:-2s]">
        <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" width="100%">
          <path d="M441.2,324.4Q410,400,329.8,449.6Q249.5,500,165.2,460.2Q81,420.5,55.8,335.2Q30.5,250,56.5,166.8Q82.5,83.5,166.2,56.8Q250,30,325.2,55.2Q400.5,80.5,432.2,165.2Q464,250,441.2,324.4Z" fill="currentColor"></path>
        </svg>
      </div>
      <div className="absolute top-10 right-10 w-48 bg-yellow-300 border-2 border-black p-4 shadow-[4px_4px_0px_#000] -rotate-6 opacity-80 hidden md:block">
        <h3 className="text-black font-bold font-['Roboto_Mono',_monospace]">Neo-Brutalism</h3>
        <div className="w-full h-2 bg-pink-500 mt-2 border-t-2 border-black"></div>
      </div>
       <div className="absolute bottom-10 left-10 w-40 h-40 bg-slate-200 rounded-full shadow-[inset_7px_7px_14px_#c7cedb,_inset_-7px_-7px_14px_#ffffff] opacity-70 hidden md:block"></div>
      <div className="absolute bottom-1/3 right-10 w-56 h-32 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 animate-float [animation-delay:-4s] hidden md:block"></div>
      <div className="absolute top-1/2 left-10 text-9xl text-yellow-300/10 font-['Cinzel_Decorative',_cursive] select-none hidden md:block">DECO</div>
      
      <main>
        {/* --- Hero Section --- */}
        <div className="relative min-h-[calc(100vh-8rem)] flex items-center justify-center text-center z-10">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white" style={{ textShadow: '0 0 25px rgba(255,255,255,0.4)' }}>
              The Spectrum of Style
            </h1>
            <p className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-300">
              An interactive journey through the history and creativity of web design. Explore foundational principles, modern trends, and avant-garde aesthetics in one place.
            </p>
            <p className="relative inline-block mt-4 text-cyan-300 font-mono animate-glitch-subtle" data-text="SELECT A STYLE TO BEGIN">
              SELECT A STYLE TO BEGIN
            </p>
            <div className="mt-10">
              <Link 
                to="/flat" 
                className="inline-block bg-white text-gray-900 font-bold text-lg py-4 px-10 rounded-lg shadow-2xl transform transition-all duration-300 hover:scale-110 hover:bg-yellow-300"
              >
                Explore the Showcase
              </Link>
            </div>
          </div>
        </div>

        {/* --- Category Section --- */}
        <div className="relative z-10 max-w-5xl mx-auto pb-20">
          <h2 className="text-center text-3xl font-bold text-white mb-2" style={{ textShadow: '0 0 15px rgba(255,255,255,0.3)' }}>
            Or, Jump Directly to a Category
          </h2>
          <p className="text-center text-cyan-300 font-mono mb-8">
            SELECT A COLLECTION TO EXPLORE
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {DESIGN_STYLE_GROUPS.map((group) => (
              <Link
                key={group.name}
                to={group.path}
                className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 text-center flex items-center justify-center h-32
                           transition-all duration-300 hover:bg-white/20 hover:border-white/30 transform hover:-translate-y-2"
              >
                <span className="text-white font-bold text-lg">{group.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;