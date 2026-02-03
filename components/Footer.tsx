import React from 'react';
import { Link } from 'react-router-dom';
import { navLinks } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <img src="logo.png" alt="Bilal Kılıç Enerji Logo" className="h-20" />
            </Link>
            <p className="text-slate-400 max-w-md">
              Sürdürülebilir bir gelecek için akıllı enerji çözümleri sunarak işletmenizi yarına hazırlıyoruz.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hızlı Menü</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">İletişim</h3>
            <ul className="space-y-2 text-slate-400">
              <li>info@kilicenerji.com</li>
              <li>Mustafa Kemal Mah. 2141 Cad.</li>
              <li>Fazlıoğlu Apt. No: 32/8</li>
              <li>Çankaya / ANKARA</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Bilal Kılıç Enerji. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;