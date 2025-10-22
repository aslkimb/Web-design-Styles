import React from 'react';
import { NavLink } from 'react-router-dom';
import { DESIGN_STYLE_GROUPS } from '../constants';
import { useNavbarTheme } from '../contexts/NavbarThemeContext';

const Navbar: React.FC = () => {
  const { theme } = useNavbarTheme();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${theme.container}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className={`text-xl font-bold transition-colors ${theme.brand}`}>
               <span className="font-light">Style</span>
               <span className={`font-semibold ${theme.brandAccent}`}>Showcase</span>
            </NavLink>
          </div>
          <div className="hidden md:flex items-baseline space-x-2">
            {DESIGN_STYLE_GROUPS.map((group, index) => (
              <div key={group.name} className="relative group">
                <NavLink
                  to={group.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 focus:outline-none ${theme.link}`}
                >
                  <span>{group.name}</span>
                  <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </NavLink>
                <div className={`
                  absolute mt-3 w-56 rounded-md shadow-lg z-50
                  transition-all duration-200 ease-out
                  transform opacity-0 scale-95 invisible group-hover:visible group-hover:opacity-100 group-hover:scale-100
                  ${index >= DESIGN_STYLE_GROUPS.length - 2 ? 'right-0 origin-top-right' : 'left-0 origin-top-left'}
                  ${theme.dropdown}`
                }>
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    {group.styles.map((style) => (
                      <NavLink
                        key={style.name}
                        to={style.path}
                        end={style.path === '/'}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm transition-colors ${
                            isActive ? theme.dropdownItemActive : theme.dropdownItem
                          }`
                        }
                        role="menuitem"
                      >
                        {style.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
