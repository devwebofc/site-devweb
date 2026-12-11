import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/home/HomePage';
import AboutPage from './pages/info/AboutPage';
import SupportPage from './pages/info/SupportPage';
import PrivacyPage from './pages/info/PrivacyPage';
import CookiesPage from './pages/info/CookiesPage';
import { RouteKey, resolveRoute } from './routes';

const INFO_PAGES: Record<Exclude<RouteKey, 'home'>, React.FC> = {
  sobre: AboutPage,
  atendimento: SupportPage,
  privacidade: PrivacyPage,
  cookies: CookiesPage,
};

interface AppProps {
  /** Caminho da página (vem da URL no navegador e do pré-render no build) */
  path: string;
}

export const App: React.FC<AppProps> = ({ path }) => {
  const route = resolveRoute(path);
  const isHome = route.key === 'home';
  const [isBriefingOpen, setIsBriefingOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const handleHash = () => {
      setIsBriefingOpen(window.location.hash === '#briefing');
    };

    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, [isHome]);

  const openBriefing = () => {
    if (!isHome) {
      window.location.href = '/#briefing';
      return;
    }
    window.location.hash = 'briefing';
    setIsBriefingOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeBriefing = () => {
    window.location.hash = 'topo';
    setIsBriefingOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const InfoPage = isHome ? null : INFO_PAGES[route.key as Exclude<RouteKey, 'home'>];

  return (
    <div className="app">
      <Header onOpenBriefing={openBriefing} isHome={isHome} />
      {InfoPage ? (
        <InfoPage />
      ) : (
        <HomePage
          isBriefingOpen={isBriefingOpen}
          onOpenBriefing={openBriefing}
          onCloseBriefing={closeBriefing}
        />
      )}
      <Footer onOpenBriefing={openBriefing} isHome={isHome} />
    </div>
  );
};

export default App;
