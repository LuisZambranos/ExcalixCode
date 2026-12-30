import { lazy, Suspense, useEffect } from 'react';
import ParticlesBackground from './components/ui/ParticlesBackground';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Benefits from './components/sections/Benefits';
import Comparison from './components/sections/Comparison';
import Projects from './components/sections/Projects';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import Process from './components/sections/Process';
import FAQ from './components/sections/FAQ';
import Stack from './components/sections/Stack';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';
import { ContentProvider } from './context/ContentContext';

const AdminPage = lazy(() => import('./pages/AdminPage'));

function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/admin';

  useEffect(() => {
    if (!isAdminRoute) {
      window.scrollTo(0, 0);
    }
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return (
      <ContentProvider>
        <Suspense
          fallback={
            <div className="min-h-screen bg-excalix-bg text-excalix-muted flex items-center justify-center text-sm">
              Cargando panel...
            </div>
          }
        >
          <AdminPage />
        </Suspense>
      </ContentProvider>
    );
  }

  return (
    <ContentProvider>
      <div className="relative min-h-screen">
        <ParticlesBackground />
        <Navbar />
        <main>
          <Hero />
          <Benefits />
          <Comparison />
          <Projects />
          <Pricing />
          <Testimonials />
          <Process />
          <FAQ />
          <Stack />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </div>
    </ContentProvider>
  );
}

export default App;
