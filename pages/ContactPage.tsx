import React, { useState } from 'react';
import { MapPin, Mail, Send, Loader, CheckCircle, AlertTriangle } from 'lucide-react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [formMessage, setFormMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setFormMessage('Lütfen tüm alanları doldurun.');
      return;
    }
    setStatus('loading');
    setFormMessage('');

    // Simulate API call
    setTimeout(() => {
      // Simulate success
      setStatus('success');
      setFormMessage('Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.');
      setFormData({ name: '', email: '', message: '' });
      
      // To reset the form after a while
      setTimeout(() => {
        setStatus('idle');
        setFormMessage('');
      }, 5000);

    }, 2000);
  };

  return (
    <div className="pt-24 bg-white">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block bg-sky-100 text-sky-600 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-4">
                İLETİŞİM
            </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
            Bize Ulaşın
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto">
            Projeleriniz, danışmanlık talepleriniz veya ENYS platformu hakkında bilgi almak için yanınızdayız.
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200/80">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">İletişim Bilgilerimiz</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-700">Merkez Ofis</h3>
                    <p className="text-slate-600">Mustafa Kemal Mah. 2141 Cad.<br/>Fazlıoğlu Apt. No: 32/8<br/>Çankaya / ANKARA</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-100 to-sky-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-700">E-posta</h3>
                    <p className="text-slate-600">info@kilicenerji.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200/80">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Mesaj Gönderin</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Adınız Soyadınız</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-150" placeholder="John Doe" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-posta Adresiniz</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-150" placeholder="you@example.com" required />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Mesajınız</label>
                  <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-150" placeholder="Projeniz veya sorunuz hakkında bilgi verin..." required></textarea>
                </div>
                <div>
                  <button type="submit" disabled={status === 'loading'} className="btn-hover-gradient w-full bg-sky-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-sky-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 disabled:bg-sky-400 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {status === 'loading' && <Loader className="animate-spin w-5 h-5" />}
                    {status !== 'loading' && <Send className="w-5 h-5" />}
                    {status === 'loading' ? 'Gönderiliyor...' : 'Mesajı Gönder'}
                  </button>
                </div>
                {formMessage && (
                  <div className={`p-4 rounded-lg text-sm flex items-center gap-3 ${status === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                    {status === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    {formMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;