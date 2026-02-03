import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { Check, Gavel, Target, BarChart4, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

const PublicSolutionsPage: React.FC = () => {
    
    const obligations = [
        "Stratejik planlarda YİDEP'in yer alması zorunluluğu.",
        "Sera gazı azaltım hedeflerine uyma yükümlülüğü.",
        "Su ayak izi raporları hazırlama ve kaynak kullanımını azaltma.",
        "Enerji verimliliği analizi yaptırma ve dijital izleme sistemleri kurma.",
        "Satın alma ve ihalelerde iklim kanununa uyumlu şartnameler hazırlama.",
        "2026'ya kadar e-YİDEP sistemine raporları yükleme.",
    ];

    const solutionSteps = [
        { icon: Gavel, title: "Enerji Vizyonu ve Strateji Belirleme", description: "Kurumunuzun enerji vizyonunu ve iklim hedeflerini yasal çerçeveye uygun olarak belirliyoruz." },
        { icon: Target, title: "Operasyonel Süreçlerin Oluşturulması", description: "Tüm enerji operasyonlarınızı (veri toplama, izleme, raporlama) yönetilebilir süreçlere dönüştürüyoruz." },
        { icon: BarChart4, title: "Ölçme, İzleme ve Raporlama", description: "Dijital platformumuz ile tüm enerji, su ve emisyon verilerinizi anlık takip edip yasal raporları otomatik üretiyoruz." },
        { icon: Bot, title: "AI Destekli Analizler", description: "Yapay zeka ile verimlilik potansiyellerini ortaya çıkarıyor, anomali tespiti yapıyor ve yatırım planlamasını optimize ediyoruz." },
    ];

  return (
    <div className="pt-24 bg-white">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-white to-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                KAMU KURUMLARI VE BELEDİYELER İÇİN
            </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
            İklim Kanununa Uyum ve <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">Stratejik Enerji Yönetimi</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            Kamu kurumlarının 7552 sayılı İklim Kanunu ve ilgili yönetmelikler kapsamındaki zorunlu yükümlülüklerini yerine getirmeleri için uçtan uca teknoloji ve danışmanlık çözümleri sunuyoruz.
          </p>
        </div>
      </section>

      {/* Obligations Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
                badge="YASAL YÜKÜMLÜLÜKLER"
                title="Kurumunuzun Uyması Gereken Temel Sorumluluklar"
                subtitle="İklim Kanunu ve YİDEP yönetmeliği, kurumunuza bir dizi yeni görev ve sorumluluk getirmiştir."
            />
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {obligations.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" />
                        <p className="text-slate-700">{item}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Solution Map Section */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle
                badge="ÇÖZÜM YOL HARİTASI"
                title="Yasal Uyumu Fırsata Çevirin"
                subtitle="4 adımlık stratejik yönetim çerçevemiz ile yasal yükümlülüklerinizi karşılarken aynı zamanda kurumunuzda verimlilik artışı ve maliyet tasarrufu sağlayın."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {solutionSteps.map((step, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-slate-200/80 text-center">
                        <div className="flex justify-center mb-4">
                            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-emerald-100 to-sky-100">
                                <step.icon className="h-8 w-8 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                            </div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h3>
                        <p className="text-slate-600 text-sm">{step.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>
      
       {/* CTA Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-800 rounded-2xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-500/20 rounded-full filter blur-3xl"></div>
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-sky-500/20 rounded-full filter blur-3xl"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">YİDEP Hazırlık Sürecine Başlamaya Hazır Mısınız?</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
                        Uzman ekibimizle kurumunuza özel bir yol haritası çıkarmak ve yasal yükümlülüklerinizi eksiksiz yönetmek için bizimle iletişime geçin.
                    </p>
                    <div className="mt-8">
                        <Link
                        to="/iletisim"
                        className="bg-sky-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                        Ücretsiz Danışmanlık Alın
                        </Link>
                    </div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default PublicSolutionsPage;
