import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CorporatePage from './pages/CorporatePage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import PublicSolutionsPage from './pages/PublicSolutionsPage';
import ReferencesPage from './pages/ReferencesPage';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/kurumsal" element={<CorporatePage />} />
            <Route path="/hizmetler" element={<ServicesPage />} />
            <Route path="/kamu-cozumleri" element={<PublicSolutionsPage />} />
            <Route path="/referanslar" element={<ReferencesPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
