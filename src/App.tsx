import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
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
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMainClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IMG') {
      const img = target as HTMLImageElement;
      setLightbox({ src: img.src, alt: img.alt || 'Preview' });
    }
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-space-backdrop text-slate-100 lg:pl-72">
        <Navbar />
        <main className="flex-1" onClick={handleMainClick}>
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
        <footer className="border-t border-zinc-800 bg-[#09090b] py-8 text-center text-xs text-zinc-400">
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
                className="text-emerald-400 hover:underline"
              >
                Dokhacgiakhoa/Foundation-Galactic-Frontier-Notebook
              </a>
            </p>
          </div>
        </footer>
      </div>

      {/* Global Image Lightbox Popup (click outside or press Esc to close) */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950 p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 z-10 rounded-full border border-zinc-700 bg-zinc-900/90 p-2 text-white transition hover:bg-zinc-800"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
            />
            {lightbox.alt && (
              <p className="px-3 py-2 text-center font-mono text-xs text-zinc-300">{lightbox.alt}</p>
            )}
          </div>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
