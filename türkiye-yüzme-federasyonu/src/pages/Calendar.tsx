import React from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, MapPin, Clock, ChevronRight } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

const EVENTS = [
  {
    id: 1,
    title: "Türkiye Yıldızlar Şampiyonası",
    date: "22-25 Nisan 2026",
    location: "İstanbul, Ergun Gürsoy Havuzu",
    type: "Ulusal",
    desc: "Yıldızlar kategorisindeki en iyi yüzücülerin bir araya geldiği ulusal şampiyona."
  },
  {
    id: 2,
    title: "Açık Su Milli Takım Seçmeleri",
    date: "5-6 Mayıs 2026",
    location: "Muğla, Marmaris",
    type: "Milli Takım",
    desc: "Açık su branşında ülkemizi temsil edecek milli takım kadrosunun belirleneceği seçmeler."
  },
  {
    id: 3,
    title: "Masterlar Yaz Şampiyonası",
    date: "12-14 Haziran 2026",
    location: "Antalya",
    type: "Masterlar",
    desc: "Master yüzücülerin (25+ yaş) katılımıyla gerçekleşecek olan yaz şampiyonası."
  },
  {
    id: 4,
    title: "Türkiye Yıldız, Genç ve Açık Yaş Uzun Kulvar Milli Takım Seçmesi",
    date: "17-19 Nisan 2026",
    location: "Edirne, Olimpik Yüzme Havuzu",
    type: "Milli Takım",
    desc: "Türkiye Yıldız, Genç ve Açık Yaş Uzun Kulvar Milli Takım Seçmesi. Katılım şartları ve teknik detaylar için resmi dosyayı inceleyiniz.",
    fileUrl: "https://dosya.tyf.gov.tr/public/upload/0/2026-03/3--2026-NISAN-17-19-TURKIYE-YILDIZ-GENC-VE-ACIK-YAS-UZUN-KULVAR-MILLI-TAKIM-SECMESI.pdf"
  }
];

export const Calendar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const selectedEvent = id ? EVENTS.find(e => e.id === parseInt(id)) : null;

  if (selectedEvent) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-blue-600 text-white p-12 rounded-3xl mb-12">
              <div className="text-sm font-bold uppercase tracking-widest mb-4 opacity-80">{selectedEvent.type}</div>
              <h1 className="text-4xl font-bold mb-6">{selectedEvent.title}</h1>
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center gap-2"><CalendarIcon className="w-5 h-5" /> {selectedEvent.date}</div>
                <div className="flex items-center gap-2"><MapPin className="w-5 h-5" /> {selectedEvent.location}</div>
              </div>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold mb-6">Etkinlik Detayları</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{selectedEvent.desc}</p>
              
              {selectedEvent.fileUrl && (
                <div className="mb-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-600 p-3 rounded-xl text-white">
                      <CalendarIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-blue-900">Teknik Detaylar ve Katılım Şartları</div>
                      <div className="text-sm text-blue-700">Resmi Duyuru Dosyası (PDF)</div>
                    </div>
                  </div>
                  <a 
                    href={selectedEvent.fileUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-all"
                  >
                    Dosyayı İndir
                  </a>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <h3 className="font-bold mb-2">Kayıt Tarihleri</h3>
                  <p className="text-slate-500">1 Nisan - 15 Nisan 2026</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <h3 className="font-bold mb-2">Katılım Şartları</h3>
                  <p className="text-slate-500">Lisanslı sporcu olmak ve baraj derecelerini geçmiş olmak.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-slate-900 mb-12">Faaliyet Programı</h1>
        <div className="grid gap-6">
          {EVENTS.map((event) => (
            <motion.div 
              key={event.id}
              whileHover={{ x: 10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 bg-blue-50 rounded-2xl flex flex-col items-center justify-center text-blue-600">
                  <span className="text-xs font-bold uppercase">{event.date.split(' ')[1]}</span>
                  <span className="text-2xl font-bold">{event.date.split('-')[0]}</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-blue-600 uppercase mb-1">{event.type}</div>
                  <h3 className="text-2xl font-bold text-slate-900">{event.title}</h3>
                  <div className="flex items-center gap-4 text-slate-500 mt-2">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => navigate(`/takvim/${event.id}`)} className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2">
                Detaylar <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
