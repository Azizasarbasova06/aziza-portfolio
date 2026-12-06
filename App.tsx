import { Header } from '@/components/Header';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Interests } from '@/sections/Interests';
import { Plans } from '@/sections/Plans';
import { Contact } from '@/sections/Contact';
import { Privacy } from '@/sections/Privacy';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <a
          href="#main"
          className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-terracotta-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-cream-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <About />
            <Skills />
            <Projects />
            <Interests />
            <Plans />
            <Contact />
            <Privacy />
          </div>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
