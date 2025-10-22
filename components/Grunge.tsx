import React from 'react';

const Grunge: React.FC = () => {
  return (
    <div 
      className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[#e8e4d8] font-serif"
      style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/worn-dots.png')" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 
            className="text-5xl md:text-6xl font-extrabold text-[#4a4a4a] mb-4 inline-block bg-[#c7c1b0] p-4 border-4 border-dashed border-[#4a4a4a]/50"
          >
            Grunge
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-[#5c5c5c] mt-4">
            An aesthetic born from 90s counter-culture, featuring textured backgrounds, distressed elements, and a rebellious, anti-corporate feel.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative bg-[#d1cbb9] p-6 border-2 border-black/30 shadow-lg transform -rotate-2">
            <div className="absolute -top-3 -left-3 h-10 w-24 bg-yellow-200/50 flex items-center justify-center font-mono text-sm text-black/60 transform -rotate-12">[TOP SECRET]</div>
            <h3 className="text-3xl font-bold text-[#333] mb-4">Scrapbook Card</h3>
            <p className="text-[#4a4a4a] mb-6">
              Layouts are often messy and organic, mimicking torn paper, old photos, and layered textures to create a handmade feel.
            </p>
            <button className="bg-transparent text-red-900 font-bold py-2 px-6 border-2 border-red-900 hover:bg-red-900 hover:text-white transition-colors">
              Read More
            </button>
          </div>
          
          <div className="space-y-6">
            <div className="bg-[#d1cbb9] p-4 border-2 border-black/30">
              <img src="https://picsum.photos/id/338/500/300" alt="Grunge style" className="w-full grayscale contrast-125 border-4 border-white" />
              <p className="text-center text-sm mt-2 text-[#4a4a4a]">Faded memories. 10.23.98</p>
            </div>
            <div className="text-center">
              <a href="#" className="text-lg text-blue-800 underline hover:text-red-800 font-mono">
                &gt;&gt; Link to the underground
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grunge;