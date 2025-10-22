import React, { createContext, useState, useContext, useMemo } from 'react';
import { NavbarTheme, NavbarThemeContextType } from '../types';
import { DEFAULT_NAV_THEME } from '../constants';

const NavbarThemeContext = createContext<NavbarThemeContextType | undefined>(undefined);

export const NavbarThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<NavbarTheme>(DEFAULT_NAV_THEME);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <NavbarThemeContext.Provider value={value}>
      {children}
    </NavbarThemeContext.Provider>
  );
};

export const useNavbarTheme = (): NavbarThemeContextType => {
  const context = useContext(NavbarThemeContext);
  if (context === undefined) {
    throw new Error('useNavbarTheme must be used within a NavbarThemeProvider');
  }
  return context;
};
