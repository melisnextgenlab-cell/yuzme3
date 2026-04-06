import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, User, Globe } from 'lucide-react';

const REPS = [
  {
    city: "İstanbul",
    representative: "Özkan Çakar",
    address: "Burhan Felek Spor Kompleksi, Üsküdar/İstanbul",
    phone: "+90 (216) 341 00 00",
    email: "istanbul@tyf.gov.tr",
    website: "https://istanbul.tyf.gov.tr"
  },
  {
    city: "Sakarya",
    representative: "Hüseyin Akçay",
    address: "Sakarya Gençlik ve Spor İl Müdürlüğü, Adapazarı/Sakarya",
    phone: "+90 (264) 277 00 00",
    email: "sakarya@tyf.gov.tr",
    website: "https://sakarya.tyf.gov.tr"
  },
  {
    city: "Ankara",
    representative: "Ali Can",
    address: "Ulus İş Hanı, A Blok Kat: 5, Ulus/Ankara",
    phone: "+90 (312) 310 59 38",
    email: "ankara@tyf.gov.tr"
  },
  {
    city: "İzmir",
    representative: "Mehmet Yılmaz",
    address: "Alsancak Yüzme Havuzu, Konak/İzmir",
    phone: "+90 (232) 421 00 00",
    email: "izmir@tyf.gov.tr"
  }
];

export const ProvincialReps = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">İl Temsilcilikleri</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Türkiye genelindeki tüm il temsilciliklerimizin iletişim bilgileri ve adresleri.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REPS.map((rep, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="bg-blue-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{rep.city}</h3>
              <div className="space-y-4 text-slate-600">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-blue-500" />
                  <span className="font-bold">{rep.representative}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-1" />
                  <span className="text-sm">{rep.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">{rep.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">{rep.email}</span>
                </div>
                {rep.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-blue-500" />
                    <a href={rep.website} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                      {rep.website.replace('https://', '')}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
