import { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Roles from './components/Roles';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ScrollProgressRing from './components/ScrollProgressRing';
import { profileData } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF4F5] text-[#1F0B0E] dark:bg-[#16080A] dark:text-[#F3F4F6] overflow-x-clip">
      <Preloader />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Experience />
        <Roles />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Floating WhatsApp Quick-Call button */}
      <a
        href={profileData.links.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Call or message on WhatsApp"
        title={`WhatsApp: ${profileData.links.whatsappDisplay}`}
        className="group fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#FF2442]/50 bg-[#260D14]/92 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition hover:bg-[#FF2442] hover:border-[#FF2442] hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 text-[#FF2442] group-hover:text-white" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <ScrollProgressRing />
    </div>
  );
}
