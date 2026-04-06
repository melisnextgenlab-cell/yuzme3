import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, FileText, Download, ChevronRight, Search, ArrowLeft, Filter, User, Building2, Clock } from 'lucide-react';
import { useParams } from 'react-router-dom';

// Mock Data for Results
const MOCK_RESULTS_DATA = [
  {
    id: 1,
    title: "Milli Takım Seçmeleri - Edirne",
    date: "10-12 Mart 2026",
    course: "Uzun Kulvar",
    category: "Milli Takım",
    fileUrl: "https://dosya.tyf.gov.tr/public/upload/0/2025-03/Edirne-TUM-SONUCLARARA-DERECELI.pdf",
    branches: [
      {
        name: "50m Serbest Erkek",
        athletes: [
          { rank: 1, name: "Emre Sakçı", club: "Fenerbahçe SK", time: "00:21.60" },
          { rank: 2, name: "Doğa Çelik", club: "Galatasaray SK", time: "00:22.45" },
          { rank: 3, name: "Kemal Arda Gürdal", club: "Enka SK", time: "00:22.80" },
          { rank: 4, name: "Hüseyin Emre Sakçı", club: "Fenerbahçe SK", time: "00:22.95" },
          { rank: 5, name: "Yalım Acımış", club: "Fenerbahçe SK", time: "00:23.10" },
          { rank: 6, name: "Demirkan Demir", club: "Fenerbahçe SK", time: "00:23.25" },
          { rank: 7, name: "Efe Turan", club: "Enka SK", time: "00:23.40" }
        ]
      },
      {
        name: "100m Kurbağalama Erkek",
        athletes: [
          { rank: 1, name: "Emre Sakçı", club: "Fenerbahçe SK", time: "00:58.85" },
          { rank: 2, name: "Berkay Ömer Öğretir", club: "Enka SK", time: "00:59.20" },
          { rank: 3, name: "Demirkan Demir", club: "Fenerbahçe SK", time: "01:01.45" },
          { rank: 4, name: "Kaan Korkmaz", club: "Enka SK", time: "01:02.10" },
          { rank: 5, name: "Murat Yıldırım", club: "Galatasaray SK", time: "01:02.80" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Türkiye Yıldızlar Şampiyonası",
    date: "22-25 Nisan 2026",
    course: "Uzun Kulvar",
    category: "Ulusal",
    fileUrl: "#",
    branches: [
      {
        name: "100m Kelebek Kadın",
        athletes: [
          { rank: 1, name: "Merve Tuncel", club: "Enka SK", time: "00:59.10" },
          { rank: 2, name: "Viktoria Zeynep Güneş", club: "Enka SK", time: "00:59.80" },
          { rank: 3, name: "Aleyna Özkan", club: "Fenerbahçe SK", time: "01:00.20" },
          { rank: 4, name: "Nida Eliz Üstündağ", club: "Galatasaray SK", time: "01:00.50" },
          { rank: 5, name: "Defne Taçyıldız", club: "Enka SK", time: "01:01.10" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Masterlar Yaz Şampiyonası",
    date: "12-14 Haziran 2026",
    course: "Uzun Kulvar",
    category: "Masterlar",
    fileUrl: "#",
    branches: [
      {
        name: "50m Serbest Erkek (25-29)",
        athletes: [
          { rank: 1, name: "Caner Ekin", club: "Ferdi", time: "00:25.40" },
          { rank: 2, name: "Mert Saygın", club: "İstanbul Yüzme SK", time: "00:26.10" },
          { rank: 3, name: "Burak Tezel", club: "Ankara Yüzme SK", time: "00:26.80" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Kısa Kulvar Bölge Karmaları",
    date: "1-3 Mart 2026",
    course: "Kısa Kulvar",
    category: "Gelişim",
    fileUrl: "#",
    branches: [
      {
        name: "200m Karışık Erkek",
        athletes: [
          { rank: 1, name: "Metin Aydın", club: "Fenerbahçe SK", time: "01:58.40" },
          { rank: 2, name: "Samet Alkan", club: "Enka SK", time: "02:00.10" },
          { rank: 3, name: "Ege Başer", club: "Enka SK", time: "02:01.50" },
          { rank: 4, name: "Baturalp Ünlü", club: "Fenerbahçe SK", time: "02:02.30" },
          { rank: 5, name: "Yiğit Aslan", club: "Enka SK", time: "02:03.10" }
        ]
      }
    ]
  }
];

export const Results = () => {
  const { id } = useParams();
  const [step, setStep] = useState<'course' | 'race' | 'view'>('course');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [selectedRace, setSelectedRace] = useState<any | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFullList, setShowFullList] = useState(false);

  // Handle URL ID parameter
  useEffect(() => {
    if (id) {
      const race = MOCK_RESULTS_DATA.find(r => r.id === parseInt(id));
      if (race) {
        setSelectedCourse(race.course);
        setSelectedRace(race);
        setSelectedBranch(race.branches[0].name);
        setStep('view');
      }
    }
  }, [id]);

  // Filter races based on selected course
  const filteredRaces = useMemo(() => {
    return MOCK_RESULTS_DATA.filter(r => r.course === selectedCourse);
  }, [selectedCourse]);

  // Current branch data
  const currentBranchData = useMemo(() => {
    if (!selectedRace || !selectedBranch) return null;
    return selectedRace.branches.find((b: any) => b.name === selectedBranch);
  }, [selectedRace, selectedBranch]);

  // Search logic
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const results: any[] = [];
    MOCK_RESULTS_DATA.forEach(race => {
      race.branches.forEach(branch => {
        branch.athletes.forEach(athlete => {
          if (athlete.name.toLowerCase().includes(searchQuery.toLowerCase())) {
            results.push({
              raceTitle: race.title,
              branchName: branch.name,
              ...athlete
            });
          }
        });
      });
    });
    return results;
  }, [searchQuery]);

  const handleBack = () => {
    if (step === 'view') {
      setStep('race');
      setSelectedBranch(null);
      setShowFullList(false);
    } else if (step === 'race') {
      setStep('course');
      setSelectedCourse(null);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-2">Müsabaka Sonuçları</h1>
            <p className="text-slate-600">Federasyonumuz bünyesinde düzenlenen yarışların resmi sonuçları.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Sporcu adı ile ara..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Search Results Overlay */}
        <AnimatePresence>
          {searchQuery.trim() !== '' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Search className="text-blue-600" /> Arama Sonuçları
                </h2>
                <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">Kapat</button>
              </div>
              {searchResults.length > 0 ? (
                <div className="grid gap-4">
                  {searchResults.map((res, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors">
                      <div>
                        <div className="font-bold text-lg text-slate-900">{res.name}</div>
                        <div className="text-sm text-slate-500">{res.club}</div>
                      </div>
                      <div className="text-right mt-4 md:mt-0">
                        <div className="text-xs font-bold text-blue-600 uppercase">{res.raceTitle}</div>
                        <div className="text-sm font-medium text-slate-700">{res.branchName}</div>
                        <div className="text-xl font-mono font-bold text-blue-700">{res.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500">Sporcu bulunamadı.</div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Flow */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-8 md:p-12">
          
          {/* Navigation Breadcrumb */}
          {step !== 'course' && (
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 text-blue-600 font-bold mb-8 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-5 h-5" /> Geri Dön
            </button>
          )}

          {/* Step 1: Course Selection */}
          {step === 'course' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-8">
              <button 
                onClick={() => { setSelectedCourse('Uzun Kulvar'); setStep('race'); }}
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-900"
              >
                <img 
                  src="https://picsum.photos/seed/olympic-pool-race/800/600" 
                  alt="Uzun Kulvar" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                  <Trophy className="w-16 h-16 mb-4 text-blue-400" />
                  <h3 className="text-3xl font-bold mb-2">Uzun Kulvar</h3>
                  <p className="text-white/70 text-center">50 Metrelik Olimpik Havuz Yarışları</p>
                </div>
              </button>

              <button 
                onClick={() => { setSelectedCourse('Kısa Kulvar'); setStep('race'); }}
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-900"
              >
                <img 
                  src="https://picsum.photos/seed/short-course-race/800/600" 
                  alt="Kısa Kulvar" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                  <Clock className="w-16 h-16 mb-4 text-blue-400" />
                  <h3 className="text-3xl font-bold mb-2">Kısa Kulvar</h3>
                  <p className="text-white/70 text-center">25 Metrelik Yarı Olimpik Havuz Yarışları</p>
                </div>
              </button>
            </motion.div>
          )}

          {/* Step 2: Race Selection */}
          {step === 'race' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Filter className="text-blue-600" /> {selectedCourse} Yarışları
              </h2>
              <div className="grid gap-4">
                {filteredRaces.map((race) => (
                  <button 
                    key={race.id}
                    onClick={() => { setSelectedRace(race); setSelectedBranch(race.branches[0].name); setStep('view'); }}
                    className="flex items-center justify-between p-8 bg-slate-50 rounded-3xl hover:bg-blue-50 transition-all group text-left border border-transparent hover:border-blue-200"
                  >
                    <div>
                      <div className="text-xs font-bold text-blue-600 uppercase mb-1">{race.category}</div>
                      <h3 className="text-xl font-bold text-slate-900">{race.title}</h3>
                      <div className="text-sm text-slate-500 mt-1">{race.date}</div>
                    </div>
                    <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                  </button>
                ))}
                {filteredRaces.length === 0 && (
                  <div className="text-center py-24 text-slate-500">Bu kategoride henüz sonuçlanmış yarış bulunmamaktadır.</div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Result View */}
          {step === 'view' && selectedRace && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
                <div>
                  <div className="text-xs font-bold text-blue-600 uppercase mb-1">{selectedRace.category} | {selectedRace.course}</div>
                  <h2 className="text-4xl font-bold text-slate-900">{selectedRace.title}</h2>
                  <div className="text-slate-500 mt-2">{selectedRace.date}</div>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <select 
                    value={selectedBranch || ''}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {selectedRace.branches.map((b: any) => (
                      <option key={b.name} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                  
                  {selectedRace.fileUrl !== '#' && (
                    <a 
                      href={selectedRace.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                    >
                      <Download className="w-5 h-5" /> Tümünü İndir (PDF)
                    </a>
                  )}
                </div>
              </div>

              {/* Quick View Table */}
              <div className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100">
                <div className="px-8 py-6 bg-blue-600 text-white flex items-center justify-between">
                  <h3 className="text-xl font-bold">{selectedBranch} - En İyi Dereceler</h3>
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">İlk 5 Sporcu</span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs uppercase tracking-wider">
                        <th className="px-8 py-4 font-bold">Sıra</th>
                        <th className="px-8 py-4 font-bold">Sporcu</th>
                        <th className="px-8 py-4 font-bold">Kulüp</th>
                        <th className="px-8 py-4 font-bold">Derece</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentBranchData?.athletes.slice(0, showFullList ? undefined : 5).map((ath: any, idx: number) => (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-white transition-colors group">
                          <td className="px-8 py-6">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${ath.rank === 1 ? 'bg-yellow-400 text-white' : ath.rank === 2 ? 'bg-slate-300 text-white' : ath.rank === 3 ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-500'}`}>
                              {ath.rank}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="bg-blue-100 p-2 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <User className="w-4 h-4" />
                              </div>
                              <span className="font-bold text-slate-900">{ath.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-2 text-slate-600">
                              <Building2 className="w-4 h-4 text-slate-400" />
                              {ath.club}
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="font-mono font-bold text-blue-600 text-lg">{ath.time}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {!showFullList && currentBranchData && currentBranchData.athletes.length > 5 && (
                  <div className="p-8 flex justify-center bg-white">
                    <button 
                      onClick={() => setShowFullList(true)}
                      className="px-12 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
                    >
                      Tüm Listeyi Gör
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
