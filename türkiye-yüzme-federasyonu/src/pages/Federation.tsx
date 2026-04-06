import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Users, Award, ShieldCheck, X } from 'lucide-react';

const boardData = [
  {
    title: "Başkan",
    members: ["Erkan YALÇIN"]
  },
  {
    title: "İl Temsilciliklerinden Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Başkan V. Fatih SEZER", "Hakan YILDIZ"],
    reserves: ["Mustafa ÖZTAŞ (Yedek)"]
  },
  {
    title: "Gençlik ve Spor Bakanlığı ve Tesislerden Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Başkan V. Prof.Dr. Süleyman ŞAHİN"],
    reserves: ["Mustafa ÖZTAŞ (Yedek)"]
  },
  {
    title: "Atlama Branşından Sorumlu Yönetim Kurulu Üyeleri",
    members: ["İrfan ÖZDEMİR", "Semih KARAGÖZ"],
    reserves: ["Nevzat Serkan GÜL (Yedek)"]
  },
  {
    title: "Açık Su Branşından Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Umut GÖZEN", "Hakan YILDIZ"],
    reserves: ["Ömer ASLANOĞLU (Yedek)"]
  },
  {
    title: "Artistik Yüzme Branşından Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Umut GÖZEN", "Ufuk ÇIPLAK"],
    reserves: ["Fulya TERZİ (Yedek)"]
  },
  {
    title: "Yüzme Branşından Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Başkan V. Fatih SEZER", "Başkan V. Zeynep DEMİR", "Başkan V. Güven DUVAN"],
    reserves: ["Süleyman YADOĞLU (Yedek)", "Ömer Faruk ÖZKAN (Yedek)"]
  },
  {
    title: "Para Yüzme ve İşitme, Görme Branşlarından Sorumlu Yönetim Kurulu Üyeleri",
    members: ["Zeynep DEMİR", "İrfan ÖZDEMİR"]
  }
];

const achievementsData = {
  intro: "Türkiye Yüzme Federasyonu, son yıllarda Multinations Gençler/Yıldızlar Şampiyonaları'nda (2026'da 13+ madalya) ve Avrupa şampiyonalarında kazandığı çok sayıda altın madalya, kırılan Türkiye rekorları ve genç yüzücülerin uluslararası arenada elde ettiği kürsü başarılarıyla Türk yüzme tarihinin en istikrarlı dönemlerinden birini yaşatarak madalya sayısını 30'un üzerine çıkarmıştır.",
  highlights: [
    {
      title: "Multinations Başarıları (2026)",
      content: "Prag ve Graz'da düzenlenen Gençler ve Yıldızlar Şampiyonalarında milli yüzücüler, toplamda 13 madalya (altın, gümüş, bronz) kazanarak büyük bir başarıya imza attı."
    },
    {
      title: "Rekorlar ve Madalyalar",
      content: "2026 Multinations yarışlarında Su Yüksel, Ahmet Mete Boylu, Selinnur Sade gibi sporcular altın madalya kazanırken, 4x100m serbest erkek bayrak takımı (15 ve 18 yaş) yeni Türkiye rekorları kırdı."
    },
    {
      title: "Genel Klasman Birincilikleri",
      content: "Türk Yüzme Milli Takımı, 2019'da Multinations Gençler Şampiyonası'nı genel toplamda 1. sırada tamamlayarak tarihindeki en büyük başarılarından birini elde etti."
    },
    {
      title: "Açık Su Yüzme",
      content: "Bengisu Avcı, Ocean's 7 (Okyanus Yedilisi) serisini tamamlayan ilk ve tek Türk olarak dünya yüzme tarihine geçti ve Triple Crown ünvanını aldı."
    },
    {
      title: "Para Yüzme",
      content: "Para Swimming World Series'te Esra Yüce ve Defne Kurt gibi sporcular, Genç Kadınlar ve Açık Yaş kategorilerinde altın madalyalar kazanarak uluslararası alanda başarılar elde etti."
    }
  ],
  outro: "Federasyon, özellikle genç yeteneklerin geliştirilmesine odaklanarak Avrupa sahasında madalya sayısını 31'e yükseltmiş ve Türk yüzme sporunun uluslararası arenadaki görünürlüğünü artırmıştır."
};

const committeesData = {
  intro: "Türkiye Yüzme Federasyonu (TYF) ana statüsüne göre, federasyonun temel işleyişini sağlayan yönetim, denetim ve disiplin kurulları bulunurken; faaliyete yönelik Merkez Hakem Kurulu, Teknik Kurullar ve Eğitim Kurulu gibi alt birimler de yer alır. Bu kurullar, yüzme faaliyetlerinin planlanması, kurallara uygunluğu ve eğitim süreçlerinden sorumludur.",
  list: [
    { name: "Genel Kurul", desc: "En yetkili karar organıdır." },
    { name: "Yönetim Kurulu", desc: "Federasyon başkanı ve üyelerden oluşan icra organıdır." },
    { name: "Denetim Kurulu", desc: "Federasyonun mali ve idari işlemlerini denetler." },
    { name: "Disiplin Kurulu", desc: "Sporcu, antrenör ve hakemlerle ilgili disiplin süreçlerini yönetir." },
    { name: "Merkez Hakem Kurulu", desc: "Hakemlerin eğitimi, görevlendirilmesi ve hakemlik kurallarının uygulanmasından sorumludur TÜRKİYE YÜZME HAKEMLERİ." },
    { name: "Teknik Kurullar", desc: "Yüzme, senkronize yüzme gibi branşların teknik işleyişi ve yarışma kurallarını düzenler." },
    { name: "Eğitim Kurulu", desc: "Antrenör, yüzücü ve hakemlerin eğitimi ile eğitim faaliyetlerini düzenler." }
  ],
  outro: "Bu kurullar, Türkiye'deki yüzme branşının uluslararası standartlarda yürütülmesi ve geliştirilmesi için çalışmalar yapmaktadır."
};

const historyData = {
  intro: "Türkiye Yüzme Federasyonu (TYF), 1932'de Su Sporları Federasyonu bünyesinde temelleri atılan, 1957'de \"Yüzme, Atlama ve Sutopu Federasyonu\" adıyla müstakil yapıya kavuşan ve Türkiye'de yüzme, atlama, senkronize yüzme ve açık su branşlarını yöneten en üst kuruluştur. Fenerbahçe ve Galatasaray'ın öncülüğünde gelişen modern yüzme, 1932'den itibaren resmi şampiyonalarla kurumsallaşmıştır.",
  milestones: [
    { year: "1923-1957", event: "İlk Yapılanma: Cumhuriyetin ilanıyla spor devlet eliyle planlanmaya başlandı. İlk yüzme yarışları 15 Eylül 1923'te Büyükada'da yapıldı. 1932 yılında Türkiye İdman Cemiyetleri İttifakı'na bağlı Su Sporları Federasyonu kuruldu; bu dönemde yüzme, yelken ve kürek bir aradaydı." },
    { year: "1957", event: "Müstakil Federasyon: Yüzme branşı, 1957 yılına kadar Denizcilik Federasyonu çatısı altında faaliyet gösterdi. Bu tarihte \"Yüzme, Atlama ve Sutopu Federasyonu\" olarak bağımsız bir yapıya kavuştu." },
    { year: "1932-1960", event: "Gelişim ve İlkler: İlk Türkiye Yüzme Şampiyonası 26 Ağustos 1932'de düzenlendi. 1960'ların sonunda kulüplerarası şampiyonalar düzenli hale geldi." },
    { year: "Günümüz", event: "Modern Dönem: Günümüzde Türkiye Yüzme Federasyonu adı altında senkronize yüzme, açık su gibi alt dalları da kapsayan ulusal ve uluslararası organizasyonları yönetmektedir." }
  ],
  outro: "Türkiye'de yüzme sporu, 1873'te Galatasaray Lisesi'ndeki Fransız eğitmenlerin çabalarıyla başlamış, Fenerbahçe'nin ilk yüzme şubesini açmasıyla rekabet hız kazanmıştır."
};

export const Federation = () => {
  const [showBoard, setShowBoard] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showCommittees, setShowCommittees] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Federasyonumuz</h1>
          <p className="text-xl text-slate-600 max-w-3xl">
            Türkiye Yüzme Federasyonu, ülkemizde yüzme sporunun gelişmesi, yaygınlaşması ve 
            uluslararası alanda başarıların artması için çalışan en üst yetkili kurumdur.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <ShieldCheck className="text-blue-600" /> Misyonumuz
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Yüzme sporunu her yaştan bireye sevdirmek, yetenekli sporcuları keşfedip modern 
              yöntemlerle eğitmek ve Türk bayrağını uluslararası kürsülerde dalgalandırmaktır.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Trophy className="text-blue-600" /> Vizyonumuz
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Dünya yüzme sporunda söz sahibi, olimpiyat dereceleri hedefleyen ve spor kültürü 
              gelişmiş bir Türkiye vizyonuyla hareket ediyoruz.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Yönetim Kurulu', icon: Users, action: () => setShowBoard(true) },
            { label: 'Başarılarımız', icon: Trophy, action: () => setShowAchievements(true) },
            { label: 'Kurullar', icon: Award, action: () => setShowCommittees(true) },
            { label: 'Tarihçe', icon: ShieldCheck, action: () => setShowHistory(true) },
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              onClick={item.action}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center cursor-pointer group"
            >
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                <item.icon className="text-blue-600 w-8 h-8 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-slate-900">{item.label}</h3>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {showBoard && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col"
              >
                <div className="p-8 border-bottom border-slate-100 flex items-center justify-between bg-blue-600 text-white">
                  <h2 className="text-3xl font-bold">Yönetim Kurulu</h2>
                  <button 
                    onClick={() => setShowBoard(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto">
                  <div className="grid gap-8">
                    {boardData.map((section, idx) => (
                      <div key={idx} className="border-b border-slate-100 pb-6 last:border-0">
                        <h3 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wider">
                          {section.title}
                        </h3>
                        <div className="grid gap-2">
                          {section.members.map((member, mIdx) => (
                            <p key={mIdx} className="text-xl text-slate-900 font-medium">
                              {member}
                            </p>
                          ))}
                          {section.reserves && section.reserves.map((reserve, rIdx) => (
                            <p key={rIdx} className="text-slate-500 italic">
                              {reserve}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {showAchievements && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col"
              >
                <div className="p-8 border-bottom border-slate-100 flex items-center justify-between bg-emerald-600 text-white">
                  <h2 className="text-3xl font-bold">Başarılarımız</h2>
                  <button 
                    onClick={() => setShowAchievements(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-700 leading-relaxed mb-8 font-medium">
                      {achievementsData.intro}
                    </p>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-6">
                      Türkiye Yüzme Federasyonu'nun öne çıkan başarıları şunlardır:
                    </h3>
                    
                    <div className="grid gap-6 mb-8">
                      {achievementsData.highlights.map((item, idx) => (
                        <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-emerald-700 mb-2">{item.title}</h4>
                          <p className="text-slate-600 leading-relaxed">{item.content}</p>
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-lg text-slate-700 leading-relaxed italic border-l-4 border-emerald-500 pl-6 py-2 bg-emerald-50 rounded-r-2xl">
                      {achievementsData.outro}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {showCommittees && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col"
              >
                <div className="p-8 border-bottom border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
                  <h2 className="text-3xl font-bold">Kurullar</h2>
                  <button 
                    onClick={() => setShowCommittees(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-700 leading-relaxed mb-8">
                      {committeesData.intro}
                    </p>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-6">
                      Türkiye Yüzme Federasyonu'nun temel ve teknik kurulları şu şekildedir:
                    </h3>
                    
                    <div className="grid gap-4 mb-8">
                      {committeesData.list.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                          <div className="bg-indigo-600 p-2 rounded-lg text-white mt-1">
                            <Award className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-indigo-900">{item.name}</h4>
                            <p className="text-indigo-700 text-sm">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-slate-600 italic text-center border-t border-slate-100 pt-6">
                      {committeesData.outro}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
          {showHistory && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col"
              >
                <div className="p-8 border-bottom border-slate-100 flex items-center justify-between bg-slate-800 text-white">
                  <h2 className="text-3xl font-bold">Tarihçe</h2>
                  <button 
                    onClick={() => setShowHistory(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <X className="w-8 h-8" />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-700 leading-relaxed mb-8">
                      {historyData.intro}
                    </p>
                    
                    <div className="relative border-l-2 border-slate-200 ml-4 pl-8 space-y-8 mb-8">
                      {historyData.milestones.map((item, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-slate-800 border-4 border-white" />
                          <div className="font-bold text-slate-900 text-xl mb-1">{item.year}</div>
                          <p className="text-slate-600">{item.event}</p>
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-slate-600 italic text-center border-t border-slate-100 pt-6">
                      {historyData.outro}
                    </p>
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
