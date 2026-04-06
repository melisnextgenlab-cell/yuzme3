import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Clock, User, Calendar } from 'lucide-react';

const RECORDS = [
  {
    category: "Erkekler 50m Serbest",
    records: [
      { age: "Açık Yaş", name: "Emre Sakçı", time: "00:21.60", date: "2021", event: "Türkiye Şampiyonası" },
      { age: "19+ Yaş", name: "Emre Sakçı", time: "00:21.60", date: "2021", event: "Türkiye Şampiyonası" },
      { age: "17-18 Yaş", name: "Ümit Can Güreş", time: "00:22.50", date: "2017", event: "Avrupa Gençler" }
    ]
  },
  {
    category: "Kadınlar 50m Serbest",
    records: [
      { age: "Açık Yaş", name: "Ekaterina Avramova", time: "00:25.20", date: "2016", event: "Türkiye Şampiyonası" },
      { age: "17-18 Yaş", name: "İlknur Nihan Çakıcı", time: "00:25.80", date: "2014", event: "Türkiye Şampiyonası" }
    ]
  },
  {
    category: "Erkekler 100m Kurbağalama",
    records: [
      { age: "Açık Yaş", name: "Emre Sakçı", time: "00:58.85", date: "2022", event: "Dünya Kupası" }
    ]
  }
];

export const Records = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Türkiye Rekorları</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Yüzme branşında tüm kategorilerde kırılmış olan güncel Türkiye rekorları.
          </p>
        </motion.div>

        <div className="space-y-12">
          {RECORDS.map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <div className="bg-blue-600 px-8 py-4">
                <h2 className="text-xl font-bold text-white">{cat.category}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase tracking-wider">
                      <th className="px-8 py-4 font-bold">Yaş Grubu</th>
                      <th className="px-8 py-4 font-bold">Sporcu</th>
                      <th className="px-8 py-4 font-bold">Derece</th>
                      <th className="px-8 py-4 font-bold">Tarih</th>
                      <th className="px-8 py-4 font-bold">Müsabaka</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.records.map((rec, j) => (
                      <tr key={j} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-4 font-bold text-slate-700">{rec.age}</td>
                        <td className="px-8 py-4 flex items-center gap-2">
                          <User className="w-4 h-4 text-blue-500" /> {rec.name}
                        </td>
                        <td className="px-8 py-4 font-mono font-bold text-blue-600">{rec.time}</td>
                        <td className="px-8 py-4 text-slate-500">{rec.date}</td>
                        <td className="px-8 py-4 text-slate-500">{rec.event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
