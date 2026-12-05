import { useEffect, useState } from 'react';
import { Command } from 'lucide-react';
import { motion } from 'motion/react';

interface TopBarProps {
  onOpenCommand: () => void;
}

export function TopBar({ onOpenCommand }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-40 border-b transition-all duration-200 ease-out ${
        scrolled
          ? 'border-white/[0.08] bg-[#141414]/72 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.03),0_16px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-transparent bg-transparent backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-[-0.02em] text-[#FFF7F1] transition-colors hover:text-[#EC5B2B] whitespace-nowrap shrink-0"
        >
          Zulmi
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 font-display text-sm font-bold text-[#8A8A8A]"
        >
          <a
            href="#trajectory"
            className="transition-colors duration-150 hover:text-[#FFF7F1] whitespace-nowrap shrink-0"
          >
            Route
          </a>
          <a
            href="#work"
            className="transition-colors duration-150 hover:text-[#FFF7F1] whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#about"
            className="transition-colors duration-150 hover:text-[#FFF7F1] whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#contact"
            className="transition-colors duration-150 hover:text-[#FFF7F1] whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCommand}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141414]/85 px-3.5 py-2 font-display text-xs font-bold text-[#EEEEEE] transition-colors duration-150 hover:border-[#EC5B2B]/50 hover:bg-[#1E1E1E] hover:text-[#FFF7F1] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Open command palette"
        >
          <Command className="h-3.5 w-3.5 text-[#EC5B2B]" aria-hidden="true" />
          <kbd className="text-[11px] font-bold text-[#8A8A8A] tabular-nums">⌘K</kbd>
        </button>
      </div>
    </motion.header>
  );
}
