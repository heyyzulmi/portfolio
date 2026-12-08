/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { getLocalizedProjects, PROFILE_DETAILS } from './data/portfolioData';
import { Language, UI_COPY } from './data/translations';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { TrajectoryMapSection } from './components/TrajectoryMapSection';
import { BentoGrid, FilterCategory } from './components/BentoGrid';
import { ProjectInspector } from './components/ProjectInspector';
import { CommandPalette } from './components/CommandPalette';
import { AboutFooter } from './components/AboutFooter';

const LANG_STORAGE_KEY = 'zulmi_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'id' ? 'id' : 'en';
  });
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[lang];
  const allProjects = useMemo(() => getLocalizedProjects(lang), [lang]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return allProjects;
    return allProjects.filter((item) => item.category === activeCategory);
  }, [activeCategory, allProjects]);

  const selectedProject = useMemo(
    () => allProjects.find((item) => item.id === selectedProjectId) ?? null,
    [allProjects, selectedProjectId]
  );

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = copy.meta.title;
  }, [lang, copy.meta.title]);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE_DETAILS.email).catch(() => {});
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedEmail(true);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      copyTimerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastX = -999;
    let lastY = -999;
    let active = false;

    const updateRevealCoordinates = () => {
      rafId = 0;
      if (!active) return;
      const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--reveal-x', `${lastX - rect.left}px`);
        el.style.setProperty('--reveal-y', `${lastY - rect.top}px`);
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateRevealCoordinates);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!active) {
        active = true;
        document.documentElement.setAttribute('data-reveal-active', 'true');
      }
      scheduleUpdate();
    };

    const handleScroll = () => {
      if (active) {
        scheduleUpdate();
      }
    };

    const handleDeactivate = () => {
      active = false;
      document.documentElement.removeAttribute('data-reveal-active');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleDeactivate);
    window.addEventListener('blur', handleDeactivate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('mouseleave', handleDeactivate);
      window.removeEventListener('blur', handleDeactivate);
      document.documentElement.removeAttribute('data-reveal-active');
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-[#0A0A0A] text-[#EEEEEE]">
        <TopBar
          lang={lang}
          onChangeLang={setLang}
          copy={copy.nav}
          onOpenCommand={() => setIsCommandOpen(true)}
        />

        <main className="relative z-10">
          <HeroSection
            featuredProject={allProjects[0]}
            copy={copy.hero}
            onInspectProject={setSelectedProjectId}
            onCopyEmail={handleCopyEmail}
            copiedEmail={copiedEmail}
          />

          <TrajectoryMapSection copy={copy.trajectory} />

          <BentoGrid
            projects={filteredProjects}
            activeCategory={activeCategory}
            copy={copy.work}
            onCategoryChange={setActiveCategory}
            onInspectProject={setSelectedProjectId}
          />
        </main>

        <AboutFooter
          copy={copy.about}
          onCopyEmail={handleCopyEmail}
          copiedEmail={copiedEmail}
        />

        <ProjectInspector
          project={selectedProject}
          projects={filteredProjects}
          copy={copy.inspector}
          onClose={() => setSelectedProjectId(null)}
          onSelectProject={setSelectedProjectId}
        />

        <CommandPalette
          isOpen={isCommandOpen}
          projects={allProjects}
          copy={copy.command}
          onClose={() => setIsCommandOpen(false)}
          onInspectProject={setSelectedProjectId}
          onSelectFilter={setActiveCategory}
          onCopyEmail={handleCopyEmail}
          onToggleLanguage={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
        />

        {/* Clipboard Toast Notification */}
        <AnimatePresence>
          {copiedEmail && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className="liquid-glass-modal fixed right-6 bottom-6 z-50 rounded-xl px-4 py-2.5 text-xs font-medium text-[#FFF7F1]"
            >
              {copy.toast.copiedPrefix}{' '}
              <span className="text-[#EC5B2B]">{PROFILE_DETAILS.email}</span>{' '}
              {copy.toast.copiedSuffix}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
