import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Command } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE_DETAILS } from '../data/portfolioData';
import { Language, UiCopy } from '../data/translations';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: UiCopy['nav'];
  onOpenCommand: () => void;
}

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'id', label: 'ID' },
];

export function TopBar({ lang, onChangeLang, copy, onOpenCommand }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '#trajectory', label: copy.route },
    { href: '#work', label: copy.work },
    { href: '#about', label: copy.about },
  ] as const;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  function handleMobileNavClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    document.body.style.overflow = '';
    setIsMenuOpen(false);

    window.requestAnimationFrame(() => {
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-50 border-b transition-all duration-200 ease-out ${
          isMenuOpen
            ? 'border-transparent bg-transparent backdrop-blur-none shadow-none'
            : scrolled
              ? 'border-white/[0.08] bg-[#141414]/72 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.03),0_16px_40px_-20px_rgba(0,0,0,0.9)]'
              : 'border-transparent bg-transparent backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4">
          <a
            href="#top"
            onClick={(e) => {
              if (isMenuOpen) {
                handleMobileNavClick(e, '#top');
              }
            }}
            className="font-display text-lg font-bold tracking-[-0.02em] text-[#FFF7F1] transition-all duration-150 hover:text-[#EC5B2B] active:scale-[0.97] whitespace-nowrap shrink-0 sm:text-xl"
          >
            Zulmi
          </a>

          <nav
            aria-label={copy.primaryAria}
            className="hidden md:flex items-center gap-7 font-display text-sm font-bold text-[#8A8A8A]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-all duration-150 hover:text-[#FFF7F1] active:scale-[0.96] whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Segmented Language Selector (EN / ID) */}
            <div
              role="group"
              aria-label={copy.langGroupAria}
              className="inline-flex h-10 items-center gap-0.5 rounded-xl border border-white/[0.08] bg-[#141414]/85 p-1"
            >
              {LANG_OPTIONS.map((option) => {
                const isActive = lang === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChangeLang(option.id)}
                    className={`relative flex h-full items-center justify-center rounded-lg px-2.5 font-display text-[11px] font-bold transition-all duration-150 active:scale-[0.94] cursor-pointer ${
                      isActive ? 'text-[#FFF7F1]' : 'text-[#8A8A8A] hover:text-[#EEEEEE]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="topbar-lang-active"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-lg border border-[#EC5B2B]/45 bg-[#1E1E1E]"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden md:inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141414]/85 px-3.5 py-2 font-display text-xs font-bold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/50 hover:bg-[#1E1E1E] hover:text-[#FFF7F1] active:translate-y-0 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={copy.openCommandAria}
            >
              <Command className="h-3.5 w-3.5 text-[#EC5B2B]" aria-hidden="true" />
              <kbd className="text-[11px] font-bold text-[#8A8A8A] tabular-nums">⌘K</kbd>
            </button>

            {/* Mobile Animated Hamburger-to-X Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-fullscreen-nav"
              aria-label={isMenuOpen ? copy.closeMenuAria : copy.openMenuAria}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-150 ease-out active:scale-[0.94] cursor-pointer ${
                isMenuOpen
                  ? 'border-[#EC5B2B]/50 bg-[#1E1E1E] text-[#FFF7F1]'
                  : 'border-white/[0.08] bg-[#141414]/85 text-[#EEEEEE] hover:-translate-y-[1px] hover:border-[#EC5B2B]/45'
              }`}
            >
              <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
                <motion.span
                  initial={false}
                  animate={{
                    y: isMenuOpen ? 0 : -5,
                    rotate: isMenuOpen ? 45 : 0,
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[1.75px] w-4 rounded-full bg-current"
                />
                <motion.span
                  initial={false}
                  animate={{
                    opacity: isMenuOpen ? 0 : 1,
                    scaleX: isMenuOpen ? 0.2 : 1,
                  }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  className="absolute h-[1.75px] w-4 rounded-full bg-current"
                />
                <motion.span
                  initial={false}
                  animate={{
                    y: isMenuOpen ? 0 : 5,
                    rotate: isMenuOpen ? -45 : 0,
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[1.75px] w-4 rounded-full bg-current"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-fullscreen-nav"
            role="dialog"
            aria-modal="true"
            aria-label={copy.mobileDialogAria}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] w-screen flex-col justify-between bg-[#0A0A0A]/96 px-5 pt-24 pb-8 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between"
            >
              <nav aria-label={copy.mobileSectionsAria} className="my-auto flex flex-col border-t border-white/[0.08]">
                {navItems.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-center justify-between gap-4 border-b border-white/[0.08] py-5 text-left"
                  >
                    <span className="font-display text-3xl font-bold tracking-[-0.03em] text-[#FFF7F1] transition-colors group-hover:text-[#EC5B2B]">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#EC5B2B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="flex items-center justify-between gap-4 text-xs font-bold text-[#8A8A8A]">
                <span>{copy.mobileLocation}</span>
                <div className="flex items-center gap-5 text-[#EEEEEE]">
                  <a
                    href={PROFILE_DETAILS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#EC5B2B]"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE_DETAILS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#EC5B2B]"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
