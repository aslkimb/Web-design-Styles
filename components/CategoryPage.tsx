import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { DESIGN_STYLE_GROUPS, DEFAULT_NAV_THEME } from '../constants';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';

const CategoryPage: React.FC = () => {
  const { categoryPath } = useParams<{ categoryPath: string }>();
  const { setTheme } = useNavbarTheme();

  const category = DESIGN_STYLE_GROUPS.find(
    (group) => group.path === `/category/${categoryPath}`
  );

  useEffect(() => {
    // Set a neutral, dark theme for the category page itself
    setTheme(DEFAULT_NAV_THEME);
  }, [setTheme]);

  if (!category) {
    // If the category path is invalid, redirect to the homepage
    return <Navigate to="/" replace />;
  }

  return (
    <div className="relative w-full min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
      <div className="relative max-w-5xl mx-auto z-10">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ textShadow: '0 0 15px rgba(255,255,255,0.2)' }}>
            {category.name}
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            An exploration of styles within the "{category.name}" collection.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.styles.map((style) => {
              // Extract base text color from dropdownItem theme, removing hover effects
              const paragraphClasses = style.navTheme.dropdownItem.split(' ').filter(c => !c.startsWith('hover:')).join(' ');

              return (
                <Link
                  key={style.path}
                  to={style.path}
                  className={`group flex flex-col justify-between h-full rounded-xl p-6 text-center transition-all duration-300 transform hover:-translate-y-2 ${style.navTheme.dropdown}`}
                >
                  <div>
                    <h2 className={`text-2xl font-bold mb-2 ${style.navTheme.brand} ${style.navTheme.brandAccent}`}>
                      {style.name}
                    </h2>
                    <p className={`mb-4 h-12 ${paragraphClasses}`}>
                      Click to explore the {style.name} showcase.
                    </p>
                  </div>
                  <span className={`font-bold group-hover:underline ${style.navTheme.brandAccent}`}>
                    View Style &rarr;
                  </span>
                </Link>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryPage;
