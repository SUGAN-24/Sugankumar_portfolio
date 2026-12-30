import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, PlayCircle, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'originals', label: 'Originals' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'coding', label: 'Coding' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onReplayIntro: () => void;
}

export function Navbar({ onReplayIntro }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#164B32] bg-[#050505]/90 py-3 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#050505]/95 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#164B32] bg-[#101010] font-display text-sm font-extrabold text-[#00E676] shadow-[0_0_16px_-6px_rgba(0,230,118,0.5)] transition group-hover:border-[#FF1744] group-hover:text-[#FF1744]">
            S
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wider text-white">
              {portfolioData.brand.navBrand}
              <span className="text-[#FF1744]">.</span>
            </span>
            <span className="hidden font-mono text-[9px] tracking-[0.22em] text-[#A0A0A0] sm:block">
              THE DEVELOPER
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] ${
                  active ? 'text-[#00E676]' : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#164B32] bg-[#00E676]/10 shadow-[0_0_18px_-6px_rgba(0,230,118,0.45)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-accent="crimson"
            onClick={onReplayIntro}
            title="Replay Opening Sequence"
            className="hidden items-center gap-1.5 rounded-full border border-[#B71C1C]/60 bg-[#101010] px-3 py-1.5 text-xs font-mono text-white transition hover:border-[#FF1744] hover:text-[#FF1744] hover:shadow-[0_0_18px_-6px_rgba(255,23,68,0.5)] sm:inline-flex"
          >
            <PlayCircle className="h-3.5 w-3.5 text-[#FF1744]" />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#164B32] bg-[#101010] text-white transition hover:border-[#00E676] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-[#FF1744]" />
            ) : (
              <Menu className="h-5 w-5 text-[#00E676]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#164B32] bg-[#050505]/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:grid-cols-3"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'border-[#00E676] bg-[#00E676]/12 text-[#00E676]'
                        : 'border-[#164B32] bg-[#101010] text-white hover:border-[#FF1744]/70'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="col-span-2 mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#B71C1C]/70 bg-[#FF1744]/10 px-3.5 py-2.5 text-sm font-medium text-[#FF1744] sm:col-span-3"
              >
                <PlayCircle className="h-4 w-4" />
                <span>Replay Opening Intro</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
