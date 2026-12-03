import { useEffect, useState } from 'react';
import { Architecture } from './components/Architecture';
import { BottomCta } from './components/BottomCta';
import { Capabilities } from './components/Capabilities';
import { DemoExe } from './components/DemoExe';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LegalView, type ModalKind } from './components/Modals';
import { Navbar } from './components/Navbar';
import { Pipeline } from './components/Pipeline';
import { PixelMatrixBg } from './components/PixelMatrixBg';
import { applyThemeColor, DEFAULT_THEME_COLOR } from './utils/theme';

const STORAGE_KEY = 'n01-theme-color-v2';

export function App() {
  const [activeView, setActiveView] = useState<ModalKind>(null);
  const [themeColor, setThemeColor] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME_COLOR;
    } catch {
      return DEFAULT_THEME_COLOR;
    }
  });

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    applyThemeColor(themeColor);
    try {
      localStorage.setItem(STORAGE_KEY, themeColor);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [themeColor]);

  const openLegalView = (view: Exclude<ModalKind, null>) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeLegalView = () => {
    setActiveView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <PixelMatrixBg />
      <main id="top" className="page-shell">
        <Navbar
          themeColor={themeColor}
          onChangeThemeColor={setThemeColor}
          onNavigateHome={() => setActiveView(null)}
        />
        {activeView ? (
          <LegalView activeView={activeView} onBack={closeLegalView} />
        ) : (
          <>
            <Hero />
            <Capabilities />
            <Pipeline />
            <DemoExe />
            <Architecture />
            <BottomCta />
          </>
        )}
        <Footer
          onOpenPrivacy={() => openLegalView('privacy')}
          onOpenTerms={() => openLegalView('terms')}
        />
      </main>
    </>
  );
}

export default App;
