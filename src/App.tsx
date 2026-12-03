import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GuildHubSection } from './components/GuildHubSection';
import { BeginnerRoadmap } from './components/BeginnerRoadmap';
import { CombatSimulator } from './components/CombatSimulator';
import { ChampionsDatabase } from './components/ChampionsDatabase';
import { MothershipAndEconomy } from './components/MothershipAndEconomy';
import { EventsAndUpdatesSection } from './components/EventsAndUpdatesSection';
import { GiftCodesSection } from './components/GiftCodesSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#060913] bg-space-grid text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <GuildHubSection />
        <BeginnerRoadmap />
        <CombatSimulator />
        <ChampionsDatabase />
        <MothershipAndEconomy />
        <EventsAndUpdatesSection />
        <GiftCodesSection />
      </main>
      <footer className="border-t border-slate-800/80 bg-[#05070f] py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p>
            Foundation: Galactic Frontier — Tactical Notebook · Unofficial Fan Guide &amp; Strategy Reference.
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
  );
}

export default App;
