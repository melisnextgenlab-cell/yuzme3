import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Award, Users } from 'lucide-react';

export const Education = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Eğitim & Gelişim</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Antrenörlük, hakemlik ve sporcu gelişimi üzerine düzenlenen tüm eğitim 
            programlarımıza buradan ulaşabilirsiniz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="relative rounded-3xl overflow-hidden h-96 group">
            <img 
              src="https://images.unsplash.com/photo-1519315901367-f34ff9154487?auto=format&fit=crop&q=80&w=1000" 
              alt="Coach Education" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <h2 className="text-3xl font-bold text-white mb-2">Antrenör Eğitimleri</h2>
              <p className="text-white/70">Yeni dönem kademe kursları başladı.</p>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden h-96 group">
            <img 
              src="https://images.unsplash.com/photo-1530549387631-f01f94632f67?auto=format&fit=crop&q=80&w=1000" 
              alt="Referee Education" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <h2 className="text-3xl font-bold text-white mb-2">Hakemlik Kursları</h2>
              <p className="text-white/70">Aday hakemlik başvuruları devam ediyor.</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { label: 'Ders Materyalleri', icon: BookOpen },
            { label: 'Sertifika Sorgulama', icon: Award },
            { label: 'Eğitim Takvimi', icon: GraduationCap },
            { label: 'Seminerler', icon: Users },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="font-bold text-slate-900">{item.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
