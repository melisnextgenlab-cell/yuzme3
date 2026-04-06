import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Waves, Users, Trophy, Calendar, Award, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const NEWS = [
  {
    id: 1,
    title: "Milli Yüzücümüzden Yeni Türkiye Rekoru: 50m Serbest",
    date: "15 Mart 2026",
    category: "Milli Takım",
    image: "https://drive.google.com/uc?export=view&id=1gg2ggFo6E-CS3O6PLBQafFWzATTF7l02"
  },
  {
    id: 2,
    title: "Yüzme Hakemliği Kursu Başvuruları Başladı",
    date: "12 Mart 2026",
    category: "Eğitim",
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Uluslararası Açık Su Yüzme Şampiyonası Takvimi Açıklandı",
    date: "10 Mart 2026",
    category: "Şampiyona",
    image: "https://images.unsplash.com/photo-1438029071396-1e831a7fa6d8?auto=format&fit=crop&q=80&w=800"
  }
];

const EVENTS = [
  {
    id: 1,
    title: "Türkiye Yıldızlar Şampiyonası",
    date: "22-25 Nisan 2026",
    location: "İstanbul, Ergun Gürsoy Havuzu",
    type: "Ulusal"
  },
  {
    id: 2,
    title: "Açık Su Milli Takım Seçmeleri",
    date: "5-6 Mayıs 2026",
    location: "Muğla, Marmaris",
    type: "Milli Takım"
  },
  {
    id: 3,
    title: "Masterlar Yaz Şampiyonası",
    date: "12-14 Haziran 2026",
    location: "Antalya",
    type: "Masterlar"
  }
];

export const Home = () => {
  return (
    <>
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&q=80&w=1920" 
            alt="Swimmer" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              Türkiye Yüzme Federasyonu
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Sınırları <span className="text-blue-400 italic">Suda</span> Zorla
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed">
              Türkiye'nin yüzme sporundaki yeni vizyonu. Modern tesisler, elit sporcular ve 
              geleceğin şampiyonlarını yetiştiren profesyonel bir yapı.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/takvim" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
                Faaliyet Takvimi <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/federasyon" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-xl border border-white/20 transition-all">
                Federasyon Hakkında
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-xl border-t border-white/10 py-8 hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-4 gap-8">
            {[
              { label: 'Lisanslı Sporcu', value: '120K+', icon: Users },
              { label: 'Aktif Kulüp', value: '850+', icon: Trophy },
              { label: 'Yıllık Organizasyon', value: '120+', icon: Calendar },
              { label: 'Milli Rekorlar', value: '450+', icon: Award },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <stat.icon className="text-blue-400 w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Haberler & Duyurular</h2>
              <h3 className="text-4xl font-bold text-slate-900">Güncel Gelişmeler</h3>
            </div>
            <button className="text-blue-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Tüm Haberler <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {NEWS.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                    {item.category}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                    <Clock className="w-3 h-3" /> {item.date}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  <button className="text-slate-400 group-hover:text-blue-600 transition-colors">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Etkinlik Takvimi</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Yaklaşan Şampiyonalar</h3>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed">
              Türkiye genelinde düzenlenen tüm yüzme, sutopu, atlama ve artistik yüzme 
              faaliyetlerini buradan takip edebilirsiniz.
            </p>
            
            <div className="space-y-4">
              {EVENTS.map((event) => (
                <Link to={`/takvim/${event.id}`} key={event.id} className="flex items-center gap-6 p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group cursor-pointer">
                  <div className="flex-shrink-0 w-16 h-16 bg-slate-100 rounded-xl flex flex-col items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span className="text-xs font-bold uppercase">{event.date.split(' ')[1]}</span>
                    <span className="text-xl font-bold">{event.date.split('-')[0]}</span>
                  </div>
                  <div className="flex-grow">
                    <div className="text-xs font-bold text-blue-600 uppercase mb-1">{event.type}</div>
                    <h4 className="font-bold text-slate-900 text-lg">{event.title}</h4>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                      <MapPin className="w-3 h-3" /> {event.location}
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
            
            <Link to="/takvim" className="inline-block mt-10 px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all">
              Tüm Faaliyet Programı
            </Link>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/swimming-competition/1000/1000" 
                alt="Competition" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl max-w-xs border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-emerald-100 rounded-xl">
                  <Trophy className="text-emerald-600 w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Son Sonuç</div>
                  <div className="font-bold text-slate-900">Milli Takım Seçmeleri</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Geçtiğimiz hafta sonu Edirne'de düzenlenen seçme sonuçları açıklandı.
              </p>
              <Link to="/sonuclar/1" className="text-blue-600 text-sm font-bold flex items-center gap-1">
                Sonuçları Gör <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="milli-takim" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/20 blur-[120px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2">Milli Takım</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Ay Yıldızlı <span className="text-blue-400 italic">Gururumuz</span></h3>
              <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                Milli takımlarımız, uluslararası arenada Türkiye'yi en iyi şekilde temsil etmek için 
                aralıksız çalışıyor. Genç yeteneklerimizden olimpiyat sporcularımıza kadar 
                tüm kadromuzla geleceğe kulaç atıyoruz.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="text-3xl font-bold text-blue-400 mb-1">45+</div>
                  <div className="text-sm text-slate-400 uppercase tracking-wider font-medium">Aktif Milli Sporcu</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="text-3xl font-bold text-blue-400 mb-1">12</div>
                  <div className="text-sm text-slate-400 uppercase tracking-wider font-medium">Uluslararası Antrenör</div>
                </div>
              </div>
              <Link to="/federasyon" className="inline-flex items-center gap-2 text-blue-400 font-bold hover:gap-3 transition-all">
                Milli Takım Başarıları <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2"
            >
              <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white/5 relative group">
                <img 
                  src="https://picsum.photos/seed/national-swimmer-competition-2/1200/900" 
                  alt="Milli Yüzücü Yarışta" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-blue-600 p-6 rounded-3xl shadow-2xl border-4 border-slate-900"
              >
                <Trophy className="w-8 h-8 text-white" />
              </motion.div>
              
              {/* Experience Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Award className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-slate-900 font-bold">Uluslararası Başarı</div>
                    <div className="text-xs text-slate-500 font-medium">Multinations 2026</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Yüzme Dünyasına Katılmaya Hazır Mısın?
          </h2>
          <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto">
            Lisans işlemlerinden kulüp başvurularına, eğitim seminerlerinden hakemlik kurslarına 
            kadar tüm işlemlerinizi online portalımız üzerinden gerçekleştirebilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all shadow-xl">
              Sporcu Portalı
            </button>
            <button className="px-10 py-4 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-800 transition-all border border-blue-500">
              Kulüp Girişi
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
