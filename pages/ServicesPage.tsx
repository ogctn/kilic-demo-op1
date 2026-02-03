import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { allServices } from '../constants';
import { Link } from 'react-router-dom';
import { Cpu, CheckCircle, LineChart, GitBranch, Siren, Receipt, Wrench, Database, Map } from 'lucide-react';

const platformModules = [
    { icon: Map, title: 'Tesis Bilgileri Girişi ve Yönetimi', description: 'Tüm tesis ve varlıklarınızı sisteme tanımlayın, harita üzerinde görüntüleyin.' },
    { icon: LineChart, title: 'Tüketim Takibi ve Yönetimi', description: 'Tüm tüketim noktalarınızı anlık izleyin, analiz edin ve raporlayın.' },
    { icon: GitBranch, title: 'Üretim Takibi ve Yönetimi', description: 'GES, Kojenerasyon vb. üretim tesislerinizi merkezi olarak yönetin.' },
    { icon: Siren, title: 'Alarm Yönetimi', description: 'Reaktif, güç aşımı gibi ceza risklerine karşı proaktif uyarılar alın.' },
    { icon: Receipt, title: 'Abonelik ve Fatura Yönetimi', description: 'Tüm faturalarınızı dijital olarak yönetin, ödemeleri takip edin.' },
    { icon: Cpu, title: 'SCADA - IoT Cihaz Yönetimi', description: 'Saha cihazlarınızı ve sensörlerinizi merkezi olarak izleyin ve yönetin.' },
    { icon: Wrench, title: 'Varlık, Bakım ve İş Emri Yönetimi', description: 'Saha operasyonlarınızı ve varlık bakım süreçlerinizi dijital olarak planlayın.' },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-24 bg-slate-50">
       {/* Hero Section */}
       <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                HİZMETLERİMİZ
            </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
            Teknoloji ve Uzmanlığı <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">Birleştiriyoruz</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            Yapay zeka destekli platformumuz ve uzman danışmanlık hizmetlerimizle sürdürülebilirlik hedeflerinize ulaşmanızı sağlıyoruz.
          </p>
        </div>
      </section>

      {/* ENYS Platform Feature */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <SectionTitle
                badge="TEKNOLOJİMİZ: C.E.P. / ENYS PLATFORMU"
                title="Tüm Enerji Operasyonlarınız Tek Ekranda"
                subtitle="Merkezi Enerji İzleme ve Yönetim Platformumuz, kurumunuzun enerji altyapısını dijitalleştirerek tam kontrol ve optimizasyon sağlar."
            />
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-200/80">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {platformModules.map((module, index) => (
                    <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-100 to-sky-100">
                                <module.icon className="h-6 w-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1">{module.title}</h3>
                            <p className="text-slate-600 text-sm">{module.description}</p>
                        </div>
                    </div>
                ))}
                </div>
                 <div className="text-center mt-12">
                    <Link
                        to="/iletisim"
                        className="bg-sky-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        Platform Demosu Talep Edin
                    </Link>
                </div>
            </div>
        </div>
      </section>

      {/* Consultancy Services */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="UZMANLIK ALANLARIMIZ"
            title="Danışmanlık Hizmetlerimiz"
            subtitle="Sürdürülebilirlik yolculuğunuzda teknik, hukuki ve stratejik rehberlik sağlıyoruz."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-200/90 transition-all duration-300 hover:border-sky-300 hover:bg-white transform hover:-translate-y-1">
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
    </div>
  );
};

export default ServicesPage;
