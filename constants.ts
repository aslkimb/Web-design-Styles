import { NavbarTheme, DesignStyleGroup } from './types';

export const DEFAULT_NAV_THEME: NavbarTheme = {
  container: 'bg-gray-900/80 backdrop-blur-sm text-white shadow-lg',
  brand: 'text-white hover:text-gray-200',
  brandAccent: 'text-cyan-300',
  link: 'text-gray-300 hover:bg-gray-700 hover:text-white',
  dropdown: 'bg-gray-800 border border-gray-700',
  dropdownItem: 'text-gray-300 hover:bg-gray-700 hover:text-white',
  dropdownItemActive: 'bg-cyan-800 text-white',
};

// Theme Definitions
const flatTheme: NavbarTheme = {
  container: 'bg-white text-gray-800 shadow-md',
  brand: 'text-gray-800',
  brandAccent: 'text-blue-500',
  link: 'text-gray-500 hover:bg-gray-100 hover:text-gray-900',
  dropdown: 'bg-white border border-gray-200 shadow-lg',
  dropdownItem: 'text-gray-700 hover:bg-gray-50',
  dropdownItemActive: 'bg-blue-50 text-blue-600',
};

const materialTheme: NavbarTheme = {
  container: 'bg-white text-gray-800 shadow-md font-[Roboto,sans-serif]',
  brand: 'text-gray-800',
  brandAccent: 'text-indigo-600',
  link: 'text-gray-500 hover:bg-indigo-50 hover:text-indigo-600',
  dropdown: 'bg-white border border-gray-200 shadow-lg',
  dropdownItem: 'text-gray-700 hover:bg-indigo-50',
  dropdownItemActive: 'bg-indigo-100 text-indigo-700',
};

const skeuomorphismTheme: NavbarTheme = {
  container: 'bg-[#d3c9b8] text-[#4a3a2a] shadow-lg border-b-2 border-black/20',
  brand: 'text-[#4a3a2a] hover:text-black',
  brandAccent: 'text-red-800',
  link: 'text-[#5c4a3a] hover:bg-[#c7bdae] hover:text-black',
  dropdown: 'bg-[#e0d6c6] border border-[#b4a998] shadow-lg',
  dropdownItem: 'text-[#4a3a2a] hover:bg-[#c7bdae]',
  dropdownItemActive: 'bg-[#b4a998] text-black',
};

const neomorphismTheme: NavbarTheme = {
  container: 'bg-slate-200 text-slate-700',
  brand: 'text-slate-800',
  brandAccent: 'text-slate-600',
  link: 'text-slate-500 hover:text-slate-800',
  dropdown: 'bg-slate-200 shadow-[9px_9px_16px_#c7cedb,_-9px_-9px_16px_#ffffff]',
  dropdownItem: 'text-slate-600 hover:bg-slate-100',
  dropdownItemActive: 'text-slate-800 font-bold',
};

const glassmorphismTheme: NavbarTheme = {
  container: 'bg-white/10 backdrop-blur-md text-white border-b border-white/20',
  brand: 'text-white',
  brandAccent: 'text-purple-300',
  link: 'text-gray-200 hover:bg-white/20 hover:text-white',
  dropdown: 'bg-white/10 backdrop-blur-md border border-white/20',
  dropdownItem: 'text-gray-200 hover:bg-white/20',
  dropdownItemActive: 'bg-white/30 text-white',
};

const claymorphismTheme: NavbarTheme = {
  container: 'bg-[#e0e0e0] text-gray-800',
  brand: 'text-gray-800',
  brandAccent: 'text-gray-600',
  link: 'text-gray-600 hover:text-gray-900',
  dropdown: 'bg-[#e0e0e0] shadow-[7px_7px_15px_#bebebe,_-7px_-7px_15px_#ffffff] rounded-2xl',
  dropdownItem: 'text-gray-700 hover:bg-white/50',
  dropdownItemActive: 'text-black font-bold',
};

const neoBrutalismTheme: NavbarTheme = {
  container: 'bg-yellow-300 text-black border-b-2 border-black',
  brand: 'text-black',
  brandAccent: 'text-pink-500',
  link: 'text-black hover:bg-white/50',
  dropdown: 'bg-white border-2 border-black shadow-[4px_4px_0px_#000]',
  dropdownItem: 'text-black hover:bg-yellow-300',
  dropdownItemActive: 'bg-pink-500 text-black font-bold',
};

const brutalismTheme: NavbarTheme = {
  container: 'bg-gray-200 text-black border-b border-black',
  brand: 'text-black',
  brandAccent: 'text-black',
  link: 'text-black hover:bg-yellow-200',
  dropdown: 'bg-white border border-black',
  dropdownItem: 'text-black hover:bg-gray-200',
  dropdownItemActive: 'bg-black text-white',
};

const swissStyleTheme: NavbarTheme = {
  container: 'bg-white text-black border-b',
  brand: 'text-black',
  brandAccent: 'text-red-600',
  link: 'text-gray-700 hover:bg-gray-100',
  dropdown: 'bg-white border border-gray-200 shadow-lg',
  dropdownItem: 'text-gray-800 hover:bg-gray-100',
  dropdownItemActive: 'bg-red-600 text-white',
};

const maximalismTheme: NavbarTheme = {
  container: 'bg-rose-200 text-rose-900 border-b-4 border-double border-yellow-700',
  brand: 'text-rose-900',
  brandAccent: 'text-yellow-800',
  link: 'text-rose-800 hover:bg-white/50',
  dropdown: 'bg-amber-100 border-2 border-rose-800 shadow-lg',
  dropdownItem: 'text-rose-900 hover:bg-rose-200',
  dropdownItemActive: 'bg-rose-800 text-white',
};

const collageTheme: NavbarTheme = {
  container: 'bg-amber-50 text-stone-800 border-b border-stone-200',
  brand: 'text-stone-800',
  brandAccent: 'text-teal-500',
  link: 'text-stone-600 hover:bg-white',
  dropdown: 'bg-white shadow-lg border border-stone-200',
  dropdownItem: 'text-stone-700 hover:bg-amber-50',
  dropdownItemActive: 'bg-red-500 text-white',
};

const grungeTheme: NavbarTheme = {
  container: 'bg-[#c7c1b0] text-[#4a4a4a] border-b-2 border-dashed border-black/30',
  brand: 'text-[#333]',
  brandAccent: 'text-red-900',
  link: 'text-[#4a4a4a] hover:bg-[#d1cbb9]',
  dropdown: 'bg-[#e8e4d8] border-2 border-black/30',
  dropdownItem: 'text-[#4a4a4a] hover:bg-[#d1cbb9]',
  dropdownItemActive: 'bg-red-900 text-white',
};

const psychedelicTheme: NavbarTheme = {
  container: 'bg-black/20 backdrop-blur-sm text-white border-b border-white/30',
  brand: 'text-white',
  brandAccent: 'text-yellow-300',
  link: 'text-gray-200 hover:bg-white/20 hover:text-white',
  dropdown: 'bg-black/30 backdrop-blur-md border border-white/30',
  dropdownItem: 'text-gray-200 hover:bg-white/20',
  dropdownItemActive: 'bg-pink-500 text-white',
};

const auroraTheme: NavbarTheme = {
  container: 'bg-black/20 backdrop-blur-md text-white border-b border-white/20',
  brand: 'text-white',
  brandAccent: 'text-pink-300',
  link: 'text-gray-200 hover:bg-white/10 hover:text-white',
  dropdown: 'bg-white/10 backdrop-blur-lg border border-white/20',
  dropdownItem: 'text-gray-200 hover:bg-white/20',
  dropdownItemActive: 'bg-purple-500/50 text-white',
};

const liquidBlobTheme: NavbarTheme = {
  container: 'bg-rose-50 text-gray-800 border-b border-gray-200',
  brand: 'text-gray-800',
  brandAccent: 'text-purple-500',
  link: 'text-gray-600 hover:bg-white',
  dropdown: 'bg-white shadow-lg border border-gray-200',
  dropdownItem: 'text-gray-700 hover:bg-rose-50',
  dropdownItemActive: 'bg-teal-400 text-white',
};

const y2kTheme: NavbarTheme = {
  container: 'bg-black/20 backdrop-blur-md text-white border-b border-cyan-300/30',
  brand: 'text-white',
  brandAccent: 'text-cyan-300',
  link: 'text-cyan-200 hover:bg-cyan-500/20',
  dropdown: 'bg-gray-800/50 backdrop-blur-lg border border-cyan-300/30',
  dropdownItem: 'text-cyan-200 hover:bg-pink-500/50',
  dropdownItemActive: 'bg-pink-500 text-white',
};

const pixelArtTheme: NavbarTheme = {
  container: 'bg-[#222034] text-white border-b-4 border-[#566c86]',
  brand: 'text-white',
  brandAccent: 'text-[#ff004d]',
  link: 'text-gray-300 hover:bg-[#333c57]',
  dropdown: 'bg-[#333c57] border-4 border-[#566c86]',
  dropdownItem: 'text-gray-300 hover:bg-[#43546a]',
  dropdownItemActive: 'bg-[#ff004d] text-white',
};

const cyberpunkTheme: NavbarTheme = {
  container: 'bg-black text-cyan-300 border-b border-fuchsia-500/50',
  brand: 'text-cyan-300',
  brandAccent: 'text-fuchsia-400',
  link: 'text-cyan-400 hover:bg-cyan-900/50',
  dropdown: 'bg-black border border-cyan-500/50',
  dropdownItem: 'text-cyan-300 hover:bg-fuchsia-900/50',
  dropdownItemActive: 'bg-fuchsia-500 text-black',
};

const popArtTheme: NavbarTheme = {
  container: 'bg-yellow-300 text-black border-b-8 border-black',
  brand: 'text-black',
  brandAccent: 'text-red-500',
  link: 'text-black hover:bg-blue-400',
  dropdown: 'bg-white border-8 border-black',
  dropdownItem: 'text-black hover:bg-yellow-300',
  dropdownItemActive: 'bg-red-500 text-white',
};

const artDecoTheme: NavbarTheme = {
  container: 'bg-gray-900 text-yellow-300 border-b-2 border-yellow-500',
  brand: 'text-yellow-300',
  brandAccent: 'text-white',
  link: 'text-gray-300 hover:bg-black/50',
  dropdown: 'bg-black/80 border border-yellow-500',
  dropdownItem: 'text-gray-200 hover:bg-yellow-400 hover:text-black',
  dropdownItemActive: 'bg-yellow-500 text-black',
};

const artNouveauTheme: NavbarTheme = {
  container: 'bg-[#f5f5f0] text-[#4d4c4a] border-b border-emerald-800/20',
  brand: 'text-emerald-900',
  brandAccent: 'text-emerald-700',
  link: 'text-stone-600 hover:bg-white',
  dropdown: 'bg-white/80 backdrop-blur-sm border border-emerald-800/30 shadow-lg',
  dropdownItem: 'text-stone-700 hover:bg-[#f5f5f0]',
  dropdownItemActive: 'bg-emerald-800 text-white',
};

const bauhausTheme: NavbarTheme = {
  container: 'bg-stone-100 text-black border-b-4 border-black',
  brand: 'text-black',
  brandAccent: 'text-red-600',
  link: 'text-gray-700 hover:bg-yellow-300',
  dropdown: 'bg-white border-2 border-black',
  dropdownItem: 'text-black hover:bg-stone-100',
  dropdownItemActive: 'bg-blue-600 text-white',
};

const midCenturyModernTheme: NavbarTheme = {
  container: 'bg-white text-[#3d3d3d] shadow-md',
  brand: 'text-[#3d3d3d]',
  brandAccent: 'text-[#d9a443]',
  link: 'text-[#5a5a5a] hover:bg-gray-100',
  dropdown: 'bg-white border border-gray-200 shadow-lg',
  dropdownItem: 'text-gray-700 hover:bg-gray-50',
  dropdownItemActive: 'bg-[#f3f0e8] text-[#3d3d3d]',
};

const fiftiesSixtiesModernTheme: NavbarTheme = {
  container: 'bg-white text-gray-800 shadow-lg border-b-4 border-pink-200',
  brand: 'text-gray-800',
  brandAccent: 'text-pink-500',
  link: 'text-gray-600 hover:bg-teal-50',
  dropdown: 'bg-white border-2 border-black shadow-lg',
  dropdownItem: 'text-gray-700 hover:bg-teal-50',
  dropdownItemActive: 'bg-pink-500 text-white',
};

const postmodernismTheme: NavbarTheme = {
  container: 'bg-yellow-300 text-black border-b-4 border-black',
  brand: 'text-black',
  brandAccent: 'text-pink-500',
  link: 'text-black hover:bg-teal-200',
  dropdown: 'bg-white border-2 border-black',
  dropdownItem: 'text-black hover:bg-yellow-300',
  dropdownItemActive: 'bg-blue-500 text-white',
};

const editorialTheme: NavbarTheme = {
  container: 'bg-white text-stone-800 border-b border-stone-200 shadow',
  brand: 'text-stone-900',
  brandAccent: 'text-red-800',
  link: 'text-stone-600 hover:bg-stone-50',
  dropdown: 'bg-white border border-stone-200 shadow-lg',
  dropdownItem: 'text-stone-700 hover:bg-stone-50',
  dropdownItemActive: 'bg-red-800 text-white',
};

const antiDesignTheme: NavbarTheme = {
  container: 'bg-yellow-300 text-red-500 border-b-4 border-dashed border-red-500',
  brand: 'text-red-500',
  brandAccent: 'text-blue-500',
  link: 'text-blue-600 hover:bg-green-400',
  dropdown: 'bg-pink-500 border-4 border-green-400',
  dropdownItem: 'text-white hover:bg-purple-600',
  dropdownItemActive: 'bg-black text-yellow-300',
};

export const DESIGN_STYLE_GROUPS: DesignStyleGroup[] = [
  {
    name: 'Core Modern',
    path: '/category/core-modern',
    styles: [
      { name: 'Flat Design', path: '/flat', navTheme: flatTheme },
      { name: 'Material Design', path: '/material', navTheme: materialTheme },
      { name: 'Skeuomorphism', path: '/skeuomorphism', navTheme: skeuomorphismTheme },
      { name: 'Neomorphism', path: '/neomorphism', navTheme: neomorphismTheme },
      { name: 'Glassmorphism', path: '/glassmorphism', navTheme: glassmorphismTheme },
      { name: 'Claymorphism', path: '/claymorphism', navTheme: claymorphismTheme },
    ],
  },
  {
    name: 'Structuralist',
    path: '/category/structuralist',
    styles: [
      { name: 'Brutalism', path: '/brutalism', navTheme: brutalismTheme },
      { name: 'Neo-Brutalism', path: '/neo-brutalism', navTheme: neoBrutalismTheme },
      { name: 'Swiss Style', path: '/swiss-style', navTheme: swissStyleTheme },
      { name: 'Editorial Design', path: '/editorial', navTheme: editorialTheme },
    ],
  },
  {
    name: 'Expressive',
    path: '/category/expressive',
    styles: [
      { name: 'Maximalism', path: '/maximalism', navTheme: maximalismTheme },
      { name: 'Collage', path: '/collage', navTheme: collageTheme },
      { name: 'Grunge', path: '/grunge', navTheme: grungeTheme },
      { name: 'Psychedelic', path: '/psychedelic', navTheme: psychedelicTheme },
      { name: 'Postmodernism', path: '/postmodernism', navTheme: postmodernismTheme },
      { name: 'Anti-Design', path: '/anti-design', navTheme: antiDesignTheme },
    ],
  },
  {
    name: 'Digital & Futuristic',
    path: '/category/digital-futuristic',
    styles: [
      { name: 'Aurora', path: '/aurora', navTheme: auroraTheme },
      { name: 'Liquid & Blob', path: '/liquid-blob', navTheme: liquidBlobTheme },
      { name: 'Y2K', path: '/y2k', navTheme: y2kTheme },
      { name: 'Pixel Art', path: '/pixel-art', navTheme: pixelArtTheme },
      { name: 'Cyberpunk', path: '/cyberpunk', navTheme: cyberpunkTheme },
    ],
  },
  {
    name: 'Retro & Historic',
    path: '/category/retro-historic',
    styles: [
      { name: 'Pop Art', path: '/pop-art', navTheme: popArtTheme },
      { name: 'Art Deco', path: '/art-deco', navTheme: artDecoTheme },
      { name: 'Art Nouveau', path: '/art-nouveau', navTheme: artNouveauTheme },
      { name: 'Bauhaus', path: '/bauhaus', navTheme: bauhausTheme },
      { name: 'Mid-Century Modern', path: '/mid-century-modern', navTheme: midCenturyModernTheme },
      { name: '50s & 60s Modern', path: '/50s-60s-modern', navTheme: fiftiesSixtiesModernTheme },
    ],
  },
];
