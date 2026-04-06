import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setResponseMsg(data.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setResponseMsg(data.message || 'Bir hata oluştu.');
      }
    } catch (error) {
      setStatus('error');
      setResponseMsg('Sunucuya bağlanılamadı.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-slate-900 mb-12">İletişim</h1>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 p-4 rounded-2xl text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Adres</h3>
                  <p className="text-slate-600">Ulus İş Hanı, A Blok Kat: 5, Ulus/Ankara</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 p-4 rounded-2xl text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Telefon</h3>
                  <p className="text-slate-600">+90 (312) 310 59 38</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 p-4 rounded-2xl text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">E-posta</h3>
                  <p className="text-slate-600">info@tyf.gov.tr</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 p-4 rounded-2xl text-white">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Çalışma Saatleri</h3>
                  <p className="text-slate-600">Hafta İçi: 09:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden h-80 border border-slate-200 shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.854651336499!2d32.8524!3d39.9418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU2JzMwLjUiTiAzMsKwNTEnMDguNiJF!5e0!3m2!1str!2str!4v1615987654321!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-8">Bize Mesaj Gönderin</h2>
            
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-100 p-8 rounded-2xl text-center"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-900 mb-2">Mesajınız Alındı!</h3>
                <p className="text-green-700 mb-6">{responseMsg}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all"
                >
                  Yeni Mesaj Gönder
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Ad Soyad</label>
                    <input 
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" 
                      placeholder="Adınız Soyadınız" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">E-posta</label>
                    <input 
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" 
                      placeholder="E-posta adresiniz" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Konu</label>
                  <input 
                    required
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500" 
                    placeholder="Mesajınızın konusu" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Mesaj</label>
                  <textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 h-40" 
                    placeholder="Mesajınız..."
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{responseMsg}</span>
                  </div>
                )}

                <button 
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>İşleniyor... <Loader2 className="w-4 h-4 animate-spin" /></>
                  ) : (
                    <>Gönder <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
