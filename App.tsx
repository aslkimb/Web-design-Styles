import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { NavbarThemeProvider } from './contexts/NavbarThemeContext';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import CategoryPage from './components/CategoryPage';
import FlatDesign from './components/FlatDesign';
import MaterialDesign from './components/MaterialDesign';
import Skeuomorphism from './components/Skeuomorphism';
import Neomorphism from './components/Neomorphism';
import Glassmorphism from './components/Glassmorphism';
import Claymorphism from './components/Claymorphism';
import NeoBrutalism from './components/NeoBrutalism';
import Brutalism from './components/Brutalism';
import SwissStyle from './components/SwissStyle';
import Maximalism from './components/Maximalism';
import Collage from './components/Collage';
import Grunge from './components/Grunge';
import Psychedelic from './components/Psychedelic';
import Aurora from './components/Aurora';
import LiquidBlob from './components/LiquidBlob';
import Y2K from './components/Y2K';
import PixelArt from './components/PixelArt';
import Cyberpunk from './components/Cyberpunk';
import PopArt from './components/PopArt';
import ArtDeco from './components/ArtDeco';
import ArtNouveau from './components/ArtNouveau';
import Bauhaus from './components/Bauhaus';
import MidCenturyModern from './components/MidCenturyModern';
import FiftiesSixtiesModern from './components/FiftiesSixtiesModern';
import Postmodernism from './components/Postmodernism';
import EditorialDesign from './components/EditorialDesign';
import AntiDesign from './components/AntiDesign';

const App: React.FC = () => {
  return (
    <NavbarThemeProvider>
      <Router>
        <Navbar />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/category/:categoryPath" element={<CategoryPage />} />
            <Route path="/flat" element={<FlatDesign />} />
            <Route path="/material" element={<MaterialDesign />} />
            <Route path="/skeuomorphism" element={<Skeuomorphism />} />
            <Route path="/neomorphism" element={<Neomorphism />} />
            <Route path="/glassmorphism" element={<Glassmorphism />} />
            <Route path="/claymorphism" element={<Claymorphism />} />
            <Route path="/neo-brutalism" element={<NeoBrutalism />} />
            <Route path="/brutalism" element={<Brutalism />} />
            <Route path="/swiss-style" element={<SwissStyle />} />
            <Route path="/maximalism" element={<Maximalism />} />
            <Route path="/collage" element={<Collage />} />
            <Route path="/grunge" element={<Grunge />} />
            <Route path="/psychedelic" element={<Psychedelic />} />
            <Route path="/aurora" element={<Aurora />} />
            <Route path="/liquid-blob" element={<LiquidBlob />} />
            <Route path="/y2k" element={<Y2K />} />
            <Route path="/pixel-art" element={<PixelArt />} />
            <Route path="/cyberpunk" element={<Cyberpunk />} />
            <Route path="/pop-art" element={<PopArt />} />
            <Route path="/art-deco" element={<ArtDeco />} />
            <Route path="/art-nouveau" element={<ArtNouveau />} />
            <Route path="/bauhaus" element={<Bauhaus />} />
            <Route path="/mid-century-modern" element={<MidCenturyModern />} />
            <Route path="/50s-60s-modern" element={<FiftiesSixtiesModern />} />
            <Route path="/postmodernism" element={<Postmodernism />} />
            <Route path="/editorial" element={<EditorialDesign />} />
            <Route path="/anti-design" element={<AntiDesign />} />
          </Routes>
        </main>
      </Router>
    </NavbarThemeProvider>
  );
};

export default App;
