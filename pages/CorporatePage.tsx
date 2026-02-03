import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { certifications } from '../constants';
import { Target, Eye, Award } from 'lucide-react';

const CorporatePage: React.FC = () => {
  const stats = [
    { label: "Kuruluş Yılı", value: "2019" },
    { label: "Ekip Üyesi", value: "+20" },
    { label: "Mühendis Oranı", value: "%100" },
    { label: "AR-GE Projesi", value: "+5" },
  ];

  return (
    <div className="pt-24 bg-white">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                HAKKIMIZDA
            </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
            Enerji Dönüşümünün <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">Stratejik Ortağı</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            2019'dan beri enerji teknolojileri, sürdürülebilirlik ve dijital dönüşüm alanlarında kamu ve özel sektöre mühendislik çözümleri sunuyoruz.
          </p>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle 
                badge="BİZ RAKAMLARLA"
                title="Teknoloji ve Uzmanlıkta Güçlü Temeller"
                subtitle="Mühendislik ve Ar-Ge odaklı yapımızla, müşterilerimizin dijital dönüşüm yolculuklarına teknoloji ile yön veriyoruz."
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-white p-6 rounded-xl shadow-md border border-slate-200/60">
                  <p className="text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">{stat.value}</p>
                  <p className="mt-2 text-sm lg:text-base font-semibold text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-slate-50/70 p-8 rounded-2xl border border-slate-200/80">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Vizyonumuz</h3>
              </div>
              <p className="text-slate-600">
                Türkiye'nin düşük karbonlu ve verimli enerji geleceğine geçişinde, dijital teknolojilerle güçlendirilmiş en güvenilir stratejik çözüm ortağı olmak.
              </p>
            </div>
            <div className="bg-slate-50/70 p-8 rounded-2xl border border-slate-200/80">
               <div className="flex items-center gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Misyonumuz</h3>
              </div>
              <p className="text-slate-600">
                İklim değişikliği ile mücadelede, kurumların karbon ayak izini azaltmalarını ve enerji verimliliğini artırmalarını sağlayan ölçülebilir, denetlenebilir ve sürdürülebilir projeler geliştirmek.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
       <section className="py-20 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            badge="KALİTE VE GÜVENLİK"
            title="Uluslararası Standartlarda Hizmet"
            subtitle="Süreçlerimizi ve bilgi güvenliğimizi en güncel ISO standartlarıyla yöneterek hizmet kalitemizi güvence altına alıyoruz."
          />
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-slate-200/70 transition-shadow duration-300 hover:shadow-md">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-100 to-sky-100">
                  <Award className="w-7 h-7 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                </div>
                <div>
                    <p className="font-bold text-slate-800">{cert.name}</p>
                    <p className="text-sm text-slate-600">{cert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default CorporatePage;
