
import React, { useEffect } from 'react';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';

const EditorialDesign: React.FC = () => {
  const { setTheme } = useNavbarTheme();
  const thisTheme = DESIGN_STYLE_GROUPS.flatMap(g => g.styles).find(s => s.path === '/editorial')?.navTheme;

  useEffect(() => {
    if (thisTheme) {
      setTheme(thisTheme);
    }
    return () => setTheme(DEFAULT_NAV_THEME);
  }, [setTheme, thisTheme]);

  const headingStyle = { fontFamily: "'Playfair Display', serif" };

  return (
    <div className="w-full min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8 text-stone-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 border-b-2 border-stone-200 pb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4" style={headingStyle}>Editorial Design</h1>
          <p className="max-w-3xl mx-auto text-lg text-stone-600">
            Inspired by print media, this style prioritizes typography, hierarchy, and a strong grid system to create a clear, elegant, and readable experience.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-x-8">
          <div className="col-span-12 md:col-span-8">
            <img src="https://picsum.photos/id/219/1200/800" alt="Architectural Detail" className="w-full mb-6"/>
            <p className="text-sm text-stone-500 uppercase tracking-widest mb-2">By Jane Doe | Published Oct 26, 2023</p>
            <h2 className="text-4xl font-bold mb-6" style={headingStyle}>The Art of Asymmetry in Modern Layouts</h2>
            <div className="text-stone-700 leading-relaxed space-y-6 text-justify columns-1 sm:columns-2 gap-x-8">
              <p><span className="float-left text-6xl font-bold mr-3 mt-1 text-red-800" style={headingStyle}>L</span>orem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.</p>
              <p>Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales.</p>
              <blockquote className="border-l-4 border-red-800 pl-6 py-2 my-6 italic text-xl text-stone-900 col-span-full sm:col-span-1">
                "Design is not just what it looks like and feels like. Design is how it works."
                <cite className="block text-base not-italic text-stone-500 mt-2">- Steve Jobs</cite>
              </blockquote>
              <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh. Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam. Sorbi in justo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
            </div>
          </div>
          <aside className="col-span-12 md:col-span-4 mt-8 md:mt-0 md:pl-8 border-t-2 md:border-t-0 md:border-l-2 border-stone-200 pt-8 md:pt-0">
             <h3 className="text-2xl font-bold mb-4" style={headingStyle}>In This Article</h3>
             <ul className="space-y-3 text-red-800">
                <li className="border-b border-stone-200 pb-2"><a href="#" className="hover:underline">Introduction to Grids</a></li>
                <li className="border-b border-stone-200 pb-2"><a href="#" className="hover:underline">The Power of White Space</a></li>
                <li className="border-b border-stone-200 pb-2"><a href="#" className="hover:underline">Typographic Pairing</a></li>
                <li><a href="#" className="hover:underline">Conclusion</a></li>
             </ul>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default EditorialDesign;