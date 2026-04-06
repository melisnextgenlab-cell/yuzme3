import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, Droplets, Anchor, Wind, X, Info } from 'lucide-react';

const branchDetails = {
  'Yüzme': {
    title: 'Yüzme Branşı Hakkında',
    content: 'Yüzme, su içinde çeşitli tekniklerle ilerlemeyi temel alan bir spor dalıdır. Serbest, sırtüstü, kurbağalama ve kelebek olmak üzere dört ana stilde yarışmalar düzenlenir. Hem bireysel hem de bayrak yarışları ile olimpik düzeyde en çok ilgi gören branşlardan biridir.',
    features: [
      'Dört ana stil: Serbest, Sırtüstü, Kurbağalama, Kelebek',
      'Kısa kulvar (25m) ve Uzun kulvar (50m) yarışları',
      'Bireysel ve bayrak takımı kategorileri',
      'Tüm vücut kaslarını çalıştıran en sağlıklı sporlardan biri'
    ]
  },
  'Sutopu': {
    title: 'Sutopu Branşı Hakkında',
    content: 'Sutopu, suyun içinde iki takım arasında oynanan, topu rakip kaleye sokmayı amaçlayan bir takım sporudur. Güç, dayanıklılık, yüzme becerisi ve stratejinin birleştiği bu branş, oldukça sert ve heyecan verici bir mücadeleye sahne olur.',
    features: [
      '7 kişilik takımlar halinde oynanır',
      'Dört periyotluk maç süresi',
      'Yüksek kondisyon ve takım stratejisi gerektirir',
      'Olimpik bir takım sporudur'
    ]
  },
  'Atlama': {
    title: 'Atlama Branşı Hakkında',
    content: 'Atlama, sporcuların belirli bir yükseklikteki tramplen veya kuleden suya atlarken havada estetik hareketler sergilediği bir branştır. Hakemler tarafından hareketin zorluk derecesi ve estetiği puanlanır.',
    features: [
      'Tramplen (1m, 3m) ve Kule (10m) kategorileri',
      'Senkronize atlama yarışmaları',
      'Havada akrobatik hareketler ve estetik giriş',
      'Yüksek odaklanma ve cesaret gerektirir'
    ]
  },
  'Artistik Yüzme': {
    title: 'Artistik Yüzme Hakkında',
    content: 'Eski adıyla senkronize yüzme olan bu branş, suyun içinde müzik eşliğinde yapılan dans, jimnastik ve yüzme hareketlerinin birleşimidir. Tekli, düet ve takım kategorilerinde zarafet ve gücün senkronize bir şekilde sergilenmesini gerektirir.',
    features: [
      'Müzik eşliğinde koreografi',
      'Su altında nefes kontrolü ve esneklik',
      'Tekli, Düet ve Takım yarışmaları',
      'Zarafet, güç ve zamanlamanın mükemmel uyumu'
    ]
  },
  'Açık Su Yüzme': {
    title: 'Açık Su Yüzme Hakkında',
    content: 'Deniz, göl veya nehir gibi doğal su kütlelerinde yapılan uzun mesafeli yüzme yarışlarıdır. Genellikle 5km, 10km ve 25km gibi mesafelerde düzenlenen bu branş, doğa koşullarıyla mücadele etmeyi gerektiren üst düzey bir dayanıklılık sporudur.',
    features: [
      'Doğal su kütlelerinde (deniz, göl) yarışılır',
      '5km, 10km ve 25km olimpik mesafeler',
      'Akıntı ve dalga gibi doğa koşullarıyla mücadele',
      'Stratejik yüzme ve yüksek dayanıklılık'
    ]
  }
};

export const Branches = () => {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  const branches = [
    { name: 'Yüzme', icon: Waves, desc: 'Havuzda hız ve dayanıklılığın buluştuğu temel branşımız.' },
    { name: 'Sutopu', icon: Droplets, desc: 'Suda takım ruhu ve stratejinin en üst seviyede olduğu branş.' },
    { name: 'Atlama', icon: Anchor, desc: 'Estetik ve cesaretin havada sergilendiği branş.' },
    { name: 'Artistik Yüzme', icon: Wind, desc: 'Suyun içinde dans ve zarafetin senkronize hali.' },
    { name: 'Açık Su Yüzme', icon: Waves, desc: 'Doğal sularda sınırları zorlayan dayanıklılık branşı.' },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Branşlarımız</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Federasyonumuz bünyesinde yer alan farklı su sporları branşları hakkında detaylı 
            bilgi edinebilirsiniz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {branches.map((branch, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="bg-blue-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                <branch.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{branch.name}</h3>
              <p className="text-slate-600 mb-6">{branch.desc}</p>
              <button 
                onClick={() => setSelectedBranch(branch.name)}
                className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
              >
                Detaylı Bilgi <Info className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedBranch && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
              >
                <div className="p-8 border-bottom border-slate-100 flex items-center justify-between bg-blue-600 text-white">
                  <h2 className="text-3xl font-bold">{selectedBranch}</h2>
                  <button 
                    onClick={() => setSelectedBranch(null)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto">
                  <div className="prose prose-slate max-w-none">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">
                      {(branchDetails as any)[selectedBranch].title}
                    </h3>
                    <p className="text-lg text-slate-600 leading-relaxed mb-8">
                      {(branchDetails as any)[selectedBranch].content}
                    </p>
                    
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                      <h4 className="font-bold text-blue-900 mb-4">Öne Çıkan Özellikler</h4>
                      <ul className="space-y-3">
                        {(branchDetails as any)[selectedBranch].features.map((feature: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-3 text-blue-800">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
