import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const LogoComponent = () => (
    <Link to="/" className="flex items-center gap-3 text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md group">
      <img 
        src="/logo.png" 
        alt="Bilal Kılıç Enerji Logo" 
        className="h-16 w-auto group-hover:scale-105 transition-transform duration-300" 
      />
      <div className="flex flex-col -space-y-1">
        <span className="text-2xl font-bold tracking-tight text-slate-800">Bilal Kılıç</span>
        <span className="text-base font-semibold text-sky-500 tracking-wider">ENERJİ</span>
      </div>
    </Link>
  );

  return (
    <header className="bg-white/70 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between h-20 transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <LogoComponent />

          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `inline-block text-slate-600 hover:text-sky-500 transition-all duration-300 font-medium relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:bg-gradient-to-r from-emerald-500 to-sky-500 after:transition-all after:duration-300 transform hover:-translate-y-0.5 ${
                    isActive ? 'text-sky-500 after:w-full' : 'after:w-0'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/iletisim"
              className="bg-sky-500 text-white font-semibold px-6 py-2.5 rounded-full hover:bg-sky-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Bize Ulaşın
            </Link>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="p-2 text-slate-700 hover:text-sky-500 transition-colors"
            >
              <Menu size={32} />
            </button>
          </div>
        </div>
      </div>

      {/* --- KAYDIRILABİLİR BUZLU CAM MOBİL PANEL --- */}
      <div
        className={`fixed inset-0 h-screen w-full bg-white/95 backdrop-blur-2xl z-[60] transform transition-transform duration-500 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden`}
      >
        {/* Kapatma Butonu Sabit kalsın istersen 'sticky top-0' yapabilirsin */}
        <div className="flex justify-end items-center p-4 h-20">
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-2 text-slate-800 hover:rotate-90 transition-transform duration-300"
          >
            <X size={36} />
          </button>
        </div>
        
        {/* İçerik Alanı: justify-center yerine min-h için padding ekledik */}
        <nav className="flex flex-col items-center py-10 space-y-10 min-h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-3xl font-bold tracking-wide transition-all duration-300 px-8 py-3 rounded-2xl ${
                  isActive 
                    ? 'text-sky-600 bg-sky-500/10 scale-110' 
                    : 'text-slate-800 hover:bg-slate-200/30'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          
          <Link
            to="/iletisim"
            onClick={() => setIsOpen(false)}
            className="bg-sky-500 text-white font-bold text-xl px-12 py-4 rounded-full shadow-xl hover:bg-sky-600 active:scale-95 transition-all shadow-sky-500/20"
          >
            Bize Ulaşın
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
