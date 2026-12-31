import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Link2, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, profileData } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = window.location.href;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF4F5]/80 dark:bg-[#16080A]/78 backdrop-blur-xl border-b border-[#8F2841]/20 shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16"
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#8F2841]/35 bg-white/80 dark:bg-[#260D14]/90 font-display text-sm font-bold tracking-wider text-[#1F0B0E] dark:text-white transition group-hover:border-[#FF2442]/70">
              {profileData.brandMonogram}
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#FF2442] shadow-[0_0_8px_#FF2442]" />
            </span>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-wide text-[#1F0B0E] dark:text-white">
              {profileData.shortName}
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-[#8F2841]/25 bg-white/60 dark:bg-[#260D14]/70 px-1.5 py-1 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#734855] dark:text-[#C596A3] hover:text-[#1F0B0E] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FF2442] shadow-[0_0_16px_rgba(255,36,66,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Copy Link Button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#8F2841]/30 bg-white/75 dark:bg-[#260D14]/85 px-3 py-1.5 text-xs font-medium text-[#1F0B0E] dark:text-[#F6E6EA] hover:border-[#FF2442]/70 transition cursor-pointer"
              aria-label="Copy portfolio link"
              title="Copy portfolio URL"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#FF2442]" />
              ) : (
                <Link2 className="h-3.5 w-3.5 text-[#734855] dark:text-[#C596A3]" />
              )}
              <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            {/* Animated Day/Night Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative inline-flex h-8 w-14 items-center rounded-full border border-[#8F2841]/35 bg-white/80 dark:bg-[#260D14] p-1 transition-colors hover:border-[#FF2442]/60 cursor-pointer"
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#FF2442] text-white shadow-[0_0_12px_rgba(255,36,66,0.5)] ${
                  theme === 'dark' ? 'ml-auto' : 'mr-auto'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.span
                      key="moon"
                      initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Moon className="h-3.5 w-3.5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sun"
                      initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Sun className="h-3.5 w-3.5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.span>
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#8F2841]/30 bg-white/80 dark:bg-[#260D14] text-[#1F0B0E] dark:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="lg:hidden overflow-hidden border-t border-[#8F2841]/20 bg-[#FAF4F5]/95 dark:bg-[#16080A]/95 backdrop-blur-xl"
            >
              <div className="mx-auto grid grid-cols-2 gap-2 px-4 py-4">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                        isActive
                          ? 'bg-[#FF2442] text-white shadow-[0_0_14px_rgba(255,36,66,0.35)]'
                          : 'bg-[#6E1A30]/10 text-[#1F0B0E] dark:text-[#E8CFD6] hover:bg-[#6E1A30]/20'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Copied Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 right-4 sm:right-6 z-[60] flex items-center gap-2 rounded-full border border-[#FF2442]/40 bg-[#16080A] text-white px-4 py-2 text-xs font-medium shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            role="status"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FF2442]">
              <Check className="h-2.5 w-2.5 text-white" />
            </span>
            Copied!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
