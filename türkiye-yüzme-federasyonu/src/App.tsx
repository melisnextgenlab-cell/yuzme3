import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { Federation } from './pages/Federation';
import { Branches } from './pages/Branches';
import { Calendar } from './pages/Calendar';
import { Results } from './pages/Results';
import { Education } from './pages/Education';
import { Contact } from './pages/Contact';
import { Records } from './pages/Records';
import { ProvincialReps } from './pages/ProvincialReps';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-baby-blue font-sans selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/federasyon" element={<Federation />} />
            <Route path="/branslar" element={<Branches />} />
            <Route path="/rekorlar" element={<Records />} />
            <Route path="/il-temsilcilikleri" element={<ProvincialReps />} />
            <Route path="/takvim" element={<Calendar />} />
            <Route path="/takvim/:id" element={<Calendar />} />
            <Route path="/sonuclar" element={<Results />} />
            <Route path="/sonuclar/:id" element={<Results />} />
            <Route path="/egitim" element={<Education />} />
            <Route path="/iletisim" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
