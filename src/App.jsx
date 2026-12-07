import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import LetterCraft3D from './pages/LetterCraft3D';
import ETT from './pages/ETT';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import About from './pages/About';
import Careers from './pages/Careers';
import { useLanguage } from './contexts/LanguageContext';

export function AppRoutes() {
  return (
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Home />} />
            <Route path="/creative" element={<Navigate to="/services" replace />} />
            <Route path="/infrastructure" element={<Navigate to="/services" replace />} />
            <Route path="/products" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Home />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/products/lettercraft-3d" element={<LetterCraft3D />} />
            <Route path="/products/ett" element={<ETT />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
  );
}

function LocalizedRouter() {
  const { language } = useLanguage();
  return <Router basename={language === 'en' ? '/en' : '/'}><AppRoutes /></Router>;
}

function App() {
  return <LanguageProvider><LocalizedRouter /></LanguageProvider>;
}

export default App;
