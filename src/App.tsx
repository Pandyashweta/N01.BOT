import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PixelMatrixBg } from './components/PixelMatrixBg';
import { ArchitecturePage } from './pages/ArchitecturePage';
import { DemoPage } from './pages/DemoPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { HomePage } from './pages/HomePage';
import { PipelinePage } from './pages/PipelinePage';
import { RepositoriesPage } from './pages/RepositoriesPage';
import { useRouter } from './utils/router';
import { applyThemeColor, DEFAULT_THEME_COLOR } from './utils/theme';

const STORAGE_KEY = 'n01-theme-color-v2';

export function App() {
  const { route, navigate } = useRouter();
  const [themeColor, setThemeColor] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME_COLOR;
    } catch {
      return DEFAULT_THEME_COLOR;
    }
  });

  useEffect(() => {
    applyThemeColor(themeColor);
    try {
      localStorage.setItem(STORAGE_KEY, themeColor);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [themeColor]);

  const renderPage = () => {
    switch (route) {
      case '/pipeline':
        return <PipelinePage />;
      case '/demo':
        return <DemoPage />;
      case '/architecture':
        return <ArchitecturePage />;
      case '/documentation':
        return <DocumentationPage />;
      case '/repositories':
        return <RepositoriesPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <>
      <PixelMatrixBg />
      <main id="top" className="page-shell">
        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          themeColor={themeColor}
          onChangeThemeColor={setThemeColor}
        />
        {renderPage()}
        <Footer onNavigate={navigate} />
      </main>
    </>
  );
}

export default App;
