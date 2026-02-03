import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { publicReferences, privateReferences } from '../constants';
import { Link } from 'react-router-dom';
import { Building, Factory } from 'lucide-react';

interface ReferenceCardProps {
  icon: React.ElementType;
  client: string;
  service: string;
  description: string;
  isPublic?: boolean;
}

const ReferenceCard: React.FC<ReferenceCardProps> = ({ icon: Icon, client, service, description, isPublic = false }) => {
    const serviceColor = isPublic ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700';
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 border border-slate-200/80 flex flex-col sm:flex-row gap-6 items-start">
            <div className={`flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-xl ${isPublic ? 'bg-sky-100' : 'bg-emerald-100'}`}>
                <Icon className={`h-7 w-7 ${isPublic ? 'text-sky-500' : 'text-emerald-500'}`} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">{client}</h3>
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3 ${serviceColor}`}>
                    {service}
                </span>
                <p className="text-slate-600">{description}</p>
            </div>
        </div>
    );
};

const ReferencesPage: React.FC = () => {
  return (
    <div className="pt-24 bg-slate-50">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                    GÜÇLÜ İŞ BİRLİKLERİ
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
                    Çözüm Ortaklarımız
                </h1>
                <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
                    Kamu ve özel sektörde sürdürülebilirlik dönüşümüne liderlik eden kurumlarla çalışmaktan gurur duyuyoruz.
                </p>
            </div>
        </section>

        {/* Public Sector References */}
        <section className="py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight flex items-center justify-center gap-3">
                        <Building className="w-8 h-8 text-sky-500" /> Kamu Kurumları & Belediyeler
                    </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {publicReferences.map((ref, index) => (
                        <ReferenceCard key={index} {...ref} isPublic={true} />
                    ))}
                </div>
            </div>
        </section>
        
        {/* Private Sector References */}
        <section className="py-20 lg:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight flex items-center justify-center gap-3">
                        <Factory className="w-8 h-8 text-emerald-500" /> Özel Sektör & Sanayi
                    </h2>
                </div>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {privateReferences.map((ref, index) => (
                        <ReferenceCard key={index} {...ref} isPublic={false} />
                    ))}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-50 py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-sky-500 rounded-2xl p-8 md:p-16 text-center shadow-2xl bg-cover bg-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-sky-600 opacity-90"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Sizin Sektörünüz İçin Neler Yapabiliriz?</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-sky-100">
                            Kurumunuza özel referans listemiz ve vaka analizlerimiz için bizimle iletişime geçin.
                        </p>
                        <div className="mt-8">
                            <Link
                                to="/iletisim"
                                className="bg-white text-sky-600 font-semibold px-8 py-3 rounded-full hover:bg-slate-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Detaylı Bilgi Al
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
};

export default ReferencesPage;
