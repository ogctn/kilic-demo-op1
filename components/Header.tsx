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

  return (
    <header className="bg-white/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Link to="/" className="flex items-center">
            <img src="logo.png" alt="Bilal Kılıç Enerji Logo" className="h-20" />
          </Link>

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
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-sky-500 transition-colors"
              aria-label="Menüyü aç"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:hidden`}
      >
        <div className="flex justify-between items-center p-4 border-b">
           <Link to="/" className="flex items-center">
            <img src="logo.png" alt="Bilal Kılıç Enerji Logo" className="h-16" />
          </Link>
          <button onClick={() => setIsOpen(false)} aria-label="Menüyü kapat">
            <X size={28} className="text-slate-700" />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center h-[calc(100vh-80px)] space-y-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-2xl font-medium ${isActive ? 'text-sky-500' : 'text-slate-700'} hover:text-sky-500 transition-colors`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/iletisim"
            onClick={() => setIsOpen(false)}
            className="bg-sky-500 text-white font-semibold text-xl px-8 py-4 rounded-full mt-8 hover:bg-sky-600 transition-colors"
          >
            Bize Ulaşın
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;