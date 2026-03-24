import { useState, useEffect } from 'react';
import type { SchoolProfile } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import SchoolProfileInput from './components/SchoolProfileInput';
import ResultsDashboard from './components/ResultsDashboard';
import Summary from './components/Summary';

type Screen = 'input' | 'results' | 'summary';

function App() {
  const [screen, setScreen] = useState<Screen>('input');
  const [profile, setProfile] = useState<SchoolProfile | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const config = params.get('config');
    if (config) {
      try {
        const decoded = JSON.parse(atob(config));
        setProfile(decoded);
        setScreen('results');
      } catch {
        // Invalid config, ignore
      }
    }
  }, []);

  const handleSubmit = (p: SchoolProfile) => {
    setProfile(p);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {screen === 'input' && (
          <div className="animate-fadeIn">
            <SchoolProfileInput onSubmit={handleSubmit} />
          </div>
        )}
        {screen === 'results' && profile && (
          <div className="animate-fadeIn">
            <ResultsDashboard
              profile={profile}
              onViewSummary={() => { setScreen('summary'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onBack={() => setScreen('input')}
            />
          </div>
        )}
        {screen === 'summary' && profile && (
          <div className="animate-fadeIn">
            <Summary
              profile={profile}
              onBack={() => { setScreen('results'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
