import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { CvProvider } from './context/CvContext';
import { SpaceBackground } from './components/SpaceBackground';
import { PageTransition } from './components/PageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const { pathname } = useLocation();

  return (
    <>
      {/* Top Neon Beam Progress Sweep on Route Change */}
      <div
        key={`beam-${pathname}`}
        aria-hidden="true"
        className="animate-route-beam pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-[#c6ff3d] via-[#8b5cf6] to-[#c6ff3d] shadow-[0_0_16px_rgba(198,255,61,0.85)]"
      />

      {/* Ambient Space Portal Pulse + Page Content Reveal */}
      <div key={pathname} className="animate-page-enter relative">
        <div
          aria-hidden="true"
          className="animate-route-flash pointer-events-none fixed left-1/2 top-16 z-0 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#c6ff3d]/20 via-[#8b5cf6]/25 to-transparent blur-[120px]"
        />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <CvProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#0a0a0b] text-[#f5f3ee]">
            <SpaceBackground />
            <PageTransition />
            <Navbar />
            <main className="relative z-10 flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
          <CvModal />
        </BrowserRouter>
      </CvProvider>
    </LanguageProvider>
  );
}

export default App;
