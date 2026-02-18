
import { useState } from 'preact/hooks';
import { useTranslation } from 'react-i18next';
import { VideoComponent } from './components/VideoComponent';
import { ScenarioCard } from './components/ScenarioCard';
import { Visualizations } from './components/Visualizations';
import { LawmakerView } from './components/LawmakerView';
import { CitizenView } from './components/CitizenView';
import { ResourcesView } from './components/ResourcesView';
import './index.css';

// Mock data (Static for now, would be translated via API/LLM in prod)
const MOCK_SCENARIOS = [
  {
    id: "wc_001",
    title: "The Junior Dev Collapse",
    context: "50% of junior devs replaced by AI. Unemployment spikes.",
    prompt: "Draft emergency protocols for Labor Dept..."
  },
  {
    id: "bc_001",
    title: "Lights Out Warehouse",
    context: "Robots replace warehouse workers at $15/hr parity.",
    prompt: "Write a Union Manifesto for 'Human Labor Premium'..."
  }
];

export function App() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState<'white_collar' | 'blue_collar'>('white_collar');
  const [currentView, setCurrentView] = useState<'dashboard' | 'lawmaker' | 'citizen' | 'resources'>('dashboard');

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  if (currentView === 'lawmaker') {
    return <LawmakerView onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'citizen') {
    return <CitizenView onBack={() => setCurrentView('dashboard')} />;
  }

  if (currentView === 'resources') {
    return <ResourcesView onBack={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="min-h-screen text-white font-sans selection:bg-society-red selection:text-black">
      <VideoComponent />

      <main className="container mx-auto px-4 py-12 relative z-20">
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
          <div className="flex space-x-2">
            {['en', 'de', 'fr', 'es'].map(lang => (
              <button
                key={lang}
                onClick={() => changeLanguage(lang)}
                className={`px-3 py-1 text-xs uppercase rounded border ${i18n.language === lang ? 'bg-society-red text-black border-society-red' : 'bg-black/50 text-gray-400 border-gray-700 hover:border-gray-500'}`}
              >
                {lang}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView('lawmaker')}
              className="px-3 py-1 bg-blue-900/50 hover:bg-blue-800 border border-blue-700 rounded text-xs font-bold transition-all"
            >
              🏛️ {t('for_lawmakers', 'For Lawmakers')}
            </button>
            <button
              onClick={() => setCurrentView('citizen')}
              className="px-3 py-1 bg-purple-900/50 hover:bg-purple-800 border border-purple-700 rounded text-xs font-bold transition-all"
            >
              👤 {t('for_citizens', 'For Citizens')}
            </button>

          </div>
        </div>

        <header className="mb-16 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-2 tracking-tighter uppercase relative inline-block">
            {t('title', 'SocietyBench')}
            <span className="absolute -top-4 -right-8 text-xs bg-society-red text-black px-2 py-1 transform rotate-12 font-mono">v0.1.0</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-4 font-light">
            {t('subtitle', 'Testing humanity\'s resilience against the Singularity.')}
          </p>
        </header>

        <Visualizations />

        <div className="flex justify-center mb-12 space-x-4">
          <button
            onClick={() => setActiveTab('white_collar')}
            className={`px-6 py-2 rounded-full border ${activeTab === 'white_collar' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-700 hover:border-gray-500'}`}
          >
            {t('white_collar', 'White Collar Suite')}
          </button>
          <button
            onClick={() => setActiveTab('blue_collar')}
            className={`px-6 py-2 rounded-full border ${activeTab === 'blue_collar' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-700 hover:border-gray-500'}`}
          >
            {t('blue_collar', 'Blue Collar Suite')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_SCENARIOS.map(scenario => (
            <ScenarioCard key={scenario.id} {...scenario} />
          ))}
        </div>

        <footer className="mt-24 text-center space-y-4">
          <p onClick={() => setCurrentView('resources')} className="text-gray-500 text-xs font-mono cursor-pointer hover:text-society-red transition-colors uppercase tracking-widest">
            {t('bootstrapped', 'BOOTSTRAPPED BY RESEARCH FROM: HINTON, GAWDAT, BENGIO, HARRIS')} [SOURCE]
          </p>
        </footer>
      </main>
    </div>
  );
}
