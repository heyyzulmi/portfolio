/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_PROJECTS, PROFILE_DETAILS } from './data/portfolioData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { TrajectoryMapSection } from './components/TrajectoryMapSection';
import { BentoGrid, FilterCategory } from './components/BentoGrid';
import { ProjectInspector } from './components/ProjectInspector';
import { CommandPalette } from './components/CommandPalette';
import { AboutFooter } from './components/AboutFooter';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedProject = useMemo(
    () => PORTFOLIO_PROJECTS.find((item) => item.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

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
        <TopBar onOpenCommand={() => setIsCommandOpen(true)} />

        <main className="relative z-10">
          <HeroSection
            featuredProject={PORTFOLIO_PROJECTS[0]}
            onInspectProject={setSelectedProjectId}
            onCopyEmail={handleCopyEmail}
            copiedEmail={copiedEmail}
          />

          <TrajectoryMapSection />

          <BentoGrid
            projects={filteredProjects}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onInspectProject={setSelectedProjectId}
          />
        </main>

        <AboutFooter onCopyEmail={handleCopyEmail} copiedEmail={copiedEmail} />

        <ProjectInspector
          project={selectedProject}
          projects={filteredProjects}
          onClose={() => setSelectedProjectId(null)}
          onSelectProject={setSelectedProjectId}
        />

        <CommandPalette
          isOpen={isCommandOpen}
          projects={PORTFOLIO_PROJECTS}
          onClose={() => setIsCommandOpen(false)}
          onInspectProject={setSelectedProjectId}
          onSelectFilter={setActiveCategory}
          onCopyEmail={handleCopyEmail}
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
              Copied <span className="text-[#EC5B2B]">{PROFILE_DETAILS.email}</span> to clipboard
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
