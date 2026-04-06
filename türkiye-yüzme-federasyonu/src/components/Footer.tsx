import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Instagram, Twitter, Facebook, Youtube, MapPin, Clock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-8 group">
              <div className="bg-blue-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                <Waves className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight leading-tight">
                TÜRKİYE YÜZME <span className="text-blue-500">FEDERASYONU</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-8">
              Türkiye Yüzme Federasyonu'nun dijital yüzü. Yüzme sporunu tabana yaymak ve 
              uluslararası başarıları sürdürülebilir kılmak için çalışıyoruz.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/yuzmefederasyonu/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://x.com/TYFgovtr" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/yuzmefederasyonu/?locale=tr_TR" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@turkiyeyuzmefederasyonu" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-lg mb-8">Hızlı Bağlantılar</h5>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/federasyon" className="hover:text-white transition-colors">Federasyon Yönetimi</Link></li>
              <li><Link to="/federasyon" className="hover:text-white transition-colors">Kurullar</Link></li>
              <li><Link to="/federasyon" className="hover:text-white transition-colors">Mevzuat & Talimatlar</Link></li>
              <li><Link to="/iletisim" className="hover:text-white transition-colors">Kulüp Kayıt Sistemi</Link></li>
              <li><Link to="/egitim" className="hover:text-white transition-colors">Sporcu Lisans İşlemleri</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-8">Branşlar</h5>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/branslar" className="hover:text-white transition-colors">Yüzme</Link></li>
              <li><Link to="/branslar" className="hover:text-white transition-colors">Sutopu</Link></li>
              <li><Link to="/branslar" className="hover:text-white transition-colors">Atlama</Link></li>
              <li><Link to="/branslar" className="hover:text-white transition-colors">Artistik Yüzme</Link></li>
              <li><Link to="/branslar" className="hover:text-white transition-colors">Açık Su Yüzme</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-lg mb-8">İletişim</h5>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <Link to="/iletisim" className="hover:text-white transition-colors">Ulus İş Hanı, A Blok Kat: 5, Ulus/Ankara</Link>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>Hafta İçi: 09:00 - 18:00</span>
              </li>
              <li className="pt-4">
                <div className="text-xs font-bold text-slate-500 uppercase mb-2">E-Bülten Aboneliği</div>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="E-posta adresiniz" 
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500"
                  />
                  <button className="bg-blue-600 px-4 py-2 rounded-lg font-bold text-sm">Katıl</button>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 Türkiye Yüzme Federasyonu. Tüm hakları saklıdır.</p>
          <div className="flex gap-8">
            <Link to="/iletisim" className="hover:text-white">Gizlilik Politikası</Link>
            <Link to="/iletisim" className="hover:text-white">Kullanım Şartları</Link>
            <Link to="/iletisim" className="hover:text-white">KVKK</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
