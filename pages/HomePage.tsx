import React from 'react';
import { Link } from 'react-router-dom';
import { homeServices } from '../constants';
import SectionTitle from '../components/SectionTitle';
import { ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white to-slate-100 pt-32 pb-20 lg:pt-48 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-200/40 [mask-image:linear-gradient(to_bottom,white__0%,transparent_100%)]"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
              Yasal Uyum. Verimlilik. Sürdürülebilirlik.
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
              İklim Kanununa Uyum ve Enerji Dönüşümü İçin{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">Yapay Zeka Destekli Çözümler</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
              Yasal yükümlülüklerinizi fırsata çevirin. Merkezi enerji yönetim platformumuz ve uzman danışmanlık hizmetlerimizle karbon ve su ayak izinizi yönetin, verimliliği artırın.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/hizmetler"
                className="bg-sky-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 w-full sm:w-auto"
              >
                Çözümlerimizi Keşfedin
              </Link>
              <Link
                to="/iletisim"
                className="bg-white text-slate-700 font-semibold px-8 py-3 rounded-full hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-slate-300 w-full sm:w-auto flex items-center justify-center gap-2"
              >
                Uzmanına Danış <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
                badge="TEMEL HİZMETLERİMİZ"
                title="Sürdürülebilirlik Yolculuğunuzda Entegre Çözümler"
                subtitle="Teknoloji ve danışmanlığı birleştirerek yasal uyum, enerji verimliliği ve kurumsal sürdürülebilirlik hedeflerinize ulaşmanızı sağlıyoruz."
            />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 border border-slate-200/80 fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-100 mb-6">
                  <service.icon className="h-8 w-8 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-800 rounded-2xl p-8 md:p-16 text-center shadow-2xl bg-cover bg-center relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
               <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-500/20 rounded-full filter blur-3xl"></div>
               <div className="absolute -top-20 -right-20 w-72 h-72 bg-sky-500/20 rounded-full filter blur-3xl"></div>
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">İşletmenizi Geleceğe Hazırlamaya Ne Dersiniz?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
                    Kurumunuza özel referans listemiz, vaka analizlerimiz ve ENYS platformu demosu için bizimle iletişime geçin.
                </p>
                <div className="mt-8">
                    <Link
                    to="/iletisim"
                    className="bg-sky-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                    Detaylı Bilgi Al
                    </Link>
                </div>
              </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;