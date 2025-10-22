
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const Cyberpunk: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/cyberpunk')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  return (
    <div className="relative w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-black font-['Roboto_Mono',_monospace] text-cyan-300 overflow-hidden">
      <style>{`
        @keyframes text-glitch {
          2%, 64% { transform: translate(2px, 0) skew(0deg); }
          4%, 60% { transform: translate(-2px, 0) skew(0deg); }
          62% { transform: translate(0, 0) skew(5deg); }
        }
        .animate-glitch::before, .animate-glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
          overflow: hidden;
        }
        .animate-glitch::before {
          left: 2px;
          text-shadow: -2px 0 #ff00c1;
          animation: text-glitch 3s infinite linear reverse;
        }
        .animate-glitch::after {
          left: -2px;
          text-shadow: -2px 0 #00fff9, 2px 2px #ff00c1;
          animation: text-glitch 2s infinite linear reverse;
        }
        .hud-border {
          clip-path: polygon(0 10px, 10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px));
        }
      `}</style>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-10"></div>
      
      <div className="relative max-w-4xl mx-auto z-10">
        <div className="text-center mb-16">
          <h1 className="relative inline-block text-4xl md:text-5xl font-extrabold mb-4 animate-glitch" data-text="CYBERPUNK">
            CYBERPUNK
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-400" style={{ textShadow: '0 0 5px #00fff9' }}>
            High tech, low life. A dystopian future aesthetic defined by neon-drenched cityscapes, glitchy interfaces, and a gritty, synthesized reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="bg-cyan-900/20 p-6 border border-cyan-500/50 hud-border space-y-4">
                <h3 className="text-2xl font-bold text-fuchsia-400">// SYSTEM_STATUS</h3>
                <p><span className="text-green-400">&gt; NEURAL_LINK:</span> STABLE</p>
                <p><span className="text-green-400">&gt; KAIROS_V3.1:</span> ONLINE</p>
                <p><span className="text-yellow-400">&gt; WARNING:</span> Unidentified signal detected.</p>
                <button className="w-full bg-cyan-400/80 text-black font-bold py-2 px-4 mt-2 hud-border border-2 border-cyan-200 transition-all hover:bg-cyan-300 hover:brightness-125" style={{ textShadow: 'none' }}>
                  [ ENGAGE ]
                </button>
            </div>
            
            <div className="bg-fuchsia-900/20 p-6 border border-fuchsia-500/50 hud-border space-y-4">
              <h3 className="text-xl font-bold text-cyan-300 text-center">// ACCESS_TERMINAL</h3>
              <div className="bg-black/50 p-4 h-32 overflow-y-scroll">
                <p>&gt; Booting main systems...</p>
                <p>&gt; Connection established to Neo-Kyoto grid.</p>
                <p>&gt; Authenticating user...</p>
                <p className="text-red-500">&gt; ACCESS DENIED.</p>
                <p>&gt; Rerouting through shadow network...</p>
                <p className="text-green-400">&gt; Override successful.</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Cyberpunk;