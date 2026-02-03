import { Cpu, Leaf, Droplets, BookOpen, Factory, ShieldCheck, Gavel, Building } from 'lucide-react';

export const navLinks = [
  { path: '/', label: 'Anasayfa' },
  { path: '/kurumsal', label: 'Kurumsal' },
  { path: '/hizmetler', label: 'Hizmetler' },
  { path: '/kamu-cozumleri', label: 'Kamu Çözümleri' },
];

export const homeServices = [
    {
        icon: Gavel,
        title: 'Yasal Uyum & YİDEP Danışmanlığı',
        // FIX: Corrected typo in 'sürdürülebilirlik'.
        description: 'İklim Kanunu ve yönetmeliklere tam uyum sağlayarak yasal riskleri yönetin ve sürdürülebilirlik hedeflerinize ulaşın.',
    },
    {
        icon: Cpu,
        title: 'AI Destekli Enerji Platformu (ENYS)',
        description: 'Merkezi enerji izleme ve yönetim sistemiyle verimliliği artırın, operasyonel maliyetlerinizi düşürün.',
    },
    {
        icon: Leaf,
        title: 'Karbon & Su Ayak İzi Yönetimi',
        description: 'ISO 14064 ve Su Verimliliği Yönetmeliği kapsamında kurumsal ayak izinizi ölçün, raporlayın ve azaltın.',
    },
];

export const allServices = [
    {
        icon: Cpu,
        title: 'Merkezi Enerji Yönetim Platformu (ENYS)',
        description: 'Tüm enerji operasyonlarınızı tek bir merkezden, yapay zeka destekli analizlerle izleyin, yönetin ve optimize edin. Tüketim, üretim, alarm ve fatura yönetimi modülleriyle tam kontrol sağlayın.',
    },
    {
        icon: BookOpen,
        title: 'İklim Kanunu ve YİDEP Uyumu',
        description: 'Kamu kurumları için zorumlu olan Yerel İklim Değişikliği Eylem Planı (YİDEP) hazırlık ve uygulama süreçlerinde stratejik danışmanlık hizmeti sunuyoruz.',
    },
    {
        icon: Leaf,
        title: 'ISO 14064 Karbon Ayak İzi',
        description: 'Kurumsal karbon ayak izinizi uluslararası standartlara göre hesaplıyor, raporluyor ve doğrulama sürecine hazırlıyoruz. Kapsam 1, 2 ve 3 emisyonlarınızı yönetin.',
    },
    {
        icon: Droplets,
        title: 'Su Ayak İzi ve Su Verimliliği Yönetimi',
        description: 'Su Verimliliği Yönetmeliği kapsamında kurumsal su ayak izinizi hesaplıyor, su tasarruf potansiyellerini belirliyor ve yasal raporlama yükümlülüklerinizi karşılıyoruz.',
    },
    {
        icon: ShieldCheck,
        // FIX: Corrected typo in 'Sürdürülebilirlik'.
        title: 'ESG & Sürdürülebilirlik Danışmanlığı',
        description: 'Finansal performansı çevresel, sosyal ve yönetişimsel (ESG) metriklerle birleştiren entegre yönetim sistemi kurarak yatırımcı güvenini ve kurumsal itibarınızı artırın.',
    },
    {
        icon: Factory,
        title: 'Enerji Etütleri ve Verimlilik',
        description: 'Sanayi tesislerinde ve binalarda detaylı enerji etütleri gerçekleştirerek tasarruf potansiyellerini belirliyor, verimlilik artırıcı projeler (VAP) geliştiriyoruz.',
    }
];

export const corporateValues = [
    'Şeffaflık',
    'Yenilikçilik',
    // FIX: Corrected typo in 'Sürdürülebilirlik'.
    'Sürdürülebilirlik',
    'Güvenilirlik',
    'Müşteri Odaklılık',
    'Veriye Dayalı Karar'
];

export const certifications = [
    { name: 'ISO 9001', description: 'Kalite Yönetim Sistemi' },
    { name: 'ISO 20000', description: 'Bilgi Teknolojileri Hizmet Yönetim Sistemi' },
    { name: 'ISO 27001', description: 'Bilgi Güvenliği Yönetim Sistemi' },
    { name: 'ISO 15504 SPICE', description: 'Yazılım Süreçleri İyileştirme' },
    { name: 'ISO 27701', description: 'Kişisel Veri Yönetim Sistemi' },
    { name: 'ISO 42001', description: 'Yapay Zeka Yönetim Sistemi' },
];

// FIX: Add missing blogPosts export to resolve module not found error.
export const blogPosts = [
    {
        icon: Gavel,
        category: 'Yasal Uyum',
        title: 'İklim Kanunu Neler Getiriyor? Şirketler İçin Yol Haritası',
        excerpt: '7552 sayılı İklim Kanunu\'nun şirketler için getirdiği yeni yükümlülükleri ve uyum sürecinde atılması gereken adımları inceliyoruz.',
        date: '15 Ağustos 2024',
        author: 'Hukuk Departmanı'
    },
    {
        icon: Leaf,
        category: 'Sürdürülebilirlik',
        title: 'Karbon Ayak İzini Azaltmanın 5 Etkili Yolu',
        excerpt: 'Kurumsal sürdürülebilirlik hedeflerinize ulaşmak için karbon emisyonlarınızı nasıl azaltabileceğinize dair pratik ve etkili yöntemler.',
        date: '02 Ağustos 2024',
        author: 'Çevre Mühendisliği Ekibi'
    },
    {
        icon: Cpu,
        category: 'Teknoloji',
        title: 'Enerji Yönetiminde Yapay Zekanın Rolü: ENYS Platformu',
        excerpt: 'Yapay zeka destekli enerji yönetim platformumuz ENYS\'in, operasyonel verimliliği nasıl artırdığını ve maliyetleri düşürdüğünü keşfedin.',
        date: '25 Temmuz 2024',
        author: 'AR-GE Ekibi'
    }
];

// FIX: Export 'publicReferences' and 'privateReferences' to resolve module not found error.
export const publicReferences = [
    {
        icon: Building,
        client: 'Ankara Büyükşehir Belediyesi',
        service: 'YİDEP Danışmanlığı',
        description: 'Ankara için Yerel İklim Değişikliği Eylem Planı (YİDEP) hazırlanması ve yasal uyum süreçlerinin yönetimi.',
    },
    {
        icon: Building,
        client: 'Devlet Su İşleri (DSİ)',
        service: 'Merkezi Enerji Yönetim Platformu (ENYS)',
        description: 'Türkiye genelindeki DSİ tesislerinin enerji tüketimlerinin merkezi olarak izlenmesi ve yönetilmesi için ENYS platformu kurulumu.',
    },
];

export const privateReferences = [
    {
        icon: Factory,
        client: 'Organize Sanayi Bölgesi',
        service: 'Karbon & Su Ayak İzi Yönetimi',
        description: 'Bölgedeki fabrikaların ISO 14064 ve Su Verimliliği Yönetmeliği kapsamında karbon ve su ayak izlerinin hesaplanması ve raporlanması.',
    },
    {
        icon: Factory,
        client: 'Önde Gelen Çimento Fabrikası',
        service: 'Enerji Etütleri ve Verimlilik',
        description: 'Üretim tesislerinde detaylı enerji etütleri gerçekleştirilerek verimlilik artırıcı projelerin (VAP) geliştirilmesi ve uygulanması.',
    },
];