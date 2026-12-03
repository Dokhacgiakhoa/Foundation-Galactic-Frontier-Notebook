import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { BeginnerRoadmap } from './components/BeginnerRoadmap';
import { CombatSimulator } from './components/CombatSimulator';
import { ChampionsDatabase } from './components/ChampionsDatabase';
import { MothershipAndEconomy } from './components/MothershipAndEconomy';
import { EventsAndUpdatesSection } from './components/EventsAndUpdatesSection';
import { EncyclopediaSection } from './components/EncyclopediaSection';
import { GiftCodesSection } from './components/GiftCodesSection';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#060913] bg-space-grid text-slate-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/roadmap" element={<BeginnerRoadmap />} />
            <Route path="/fleets" element={<CombatSimulator />} />
            <Route path="/champions" element={<ChampionsDatabase />} />
            <Route path="/events" element={<EventsAndUpdatesSection />} />
            <Route path="/mothership" element={<MothershipAndEconomy />} />
            <Route path="/encyclopedia" element={<EncyclopediaSection />} />
            <Route path="/codes" element={<GiftCodesSection />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <footer className="border-t border-slate-800/80 bg-[#05070f] py-8 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p>
              Foundation: Galactic Frontier — [GOTG] GuardiansOfTheGalaxy Tactical Notebook · Unofficial Fan Guide.
            </p>
            <p className="mt-1.5">
              Built for Vercel Deployment · Repository:{' '}
              <a
                href="https://github.com/Dokhacgiakhoa/Foundation-Galactic-Frontier-Notebook"
                target="_blank"
                rel="noreferrer"
                className="text-amber-400/90 hover:underline"
              >
                Dokhacgiakhoa/Foundation-Galactic-Frontier-Notebook
              </a>
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
