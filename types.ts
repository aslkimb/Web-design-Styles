import React from 'react';

export interface NavbarTheme {
  container: string;
  brand: string;
  brandAccent: string;
  link: string;
  dropdown: string;
  dropdownItem: string;
  dropdownItemActive: string;
}

export interface NavbarThemeContextType {
  theme: NavbarTheme;
  setTheme: React.Dispatch<React.SetStateAction<NavbarTheme>>;
}

export interface DesignStyle {
  name: string;
  path: string;
  navTheme: NavbarTheme;
}

export interface DesignStyleGroup {
  name: string;
  path: string;
  styles: DesignStyle[];
}
