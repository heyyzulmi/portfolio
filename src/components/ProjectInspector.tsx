import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import { UiCopy } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ProjectInspectorProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  copy: UiCopy['inspector'];
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

export function ProjectInspector({
  project,
  projects,
  copy,
  onClose,
  onSelectProject,
}: ProjectInspectorProps) {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject.id);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject.id);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#0A0A0A] text-[#EEEEEE]"
        >
          {/* Full-Screen Top Bar */}
          <header className="shrink-0 border-b border-white/[0.08] bg-[#101012]/90 backdrop-blur-xl">
            <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between gap-4 px-4 py-3.5 sm:px-8 sm:py-4">
              <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#8A8A8A]">
                <span className="shrink-0 text-[#FAB387]">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="shrink-0 tabular-nums">{project.year}</span>
                <span className="hidden truncate sm:inline">
                  <span className="mr-2 text-[#8A8A8A]" aria-hidden="true">
                    ·
                  </span>
                  {project.role}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141414]/85 px-3 text-xs font-bold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/50 hover:text-[#FFF7F1] active:translate-y-0 active:scale-[0.96] cursor-pointer"
                aria-label={copy.closeAria}
              >
                <span className="hidden font-display sm:inline">{copy.closeLabel}</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Scrollable Full-Screen Case Study Body */}
          <div className="flex-1 overflow-y-auto">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex w-full max-w-[1080px] flex-col justify-center px-4 py-6 sm:px-8 sm:py-8 lg:min-h-full"
            >
              {/* Proportioned Top Split on Desktop, Vertical Stack on Mobile */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#141414] sm:rounded-2xl lg:col-span-6">
                  <ResilientImage
                    src={project.imagePath}
                    alt={project.imageAlt}
                    title={project.title}
                    className={project.imagePosition === 'top' ? 'object-top' : 'object-center'}
                  />
                </div>

                <div className="lg:col-span-6">
                  <p className="mb-1.5 text-xs font-bold text-[#FAB387] sm:hidden">{project.role}</p>
                  <h2
                    id="inspector-title"
                    className="font-display text-2xl font-bold tracking-[-0.025em] text-[#FFF7F1] sm:text-3xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2.5 text-sm font-medium leading-[1.65] text-[#CCCCCC] sm:text-[15px]">
                    {project.summary}
                  </p>

                  <div className="mt-4 border-t border-white/[0.07] pt-3.5">
                    <p className="text-xs font-bold text-[#8A8A8A]">{copy.toolsLabel}</p>
                    <p className="mt-1 text-sm font-medium text-[#EEEEEE]">
                      {project.tools.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5">
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#EC5B2B] px-5 py-2.5 font-display text-sm font-bold text-[#0A0A0A] shadow-[0_8px_24px_-12px_rgba(236,91,43,0.55)] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:bg-[#EE7948] hover:shadow-[0_12px_28px_-10px_rgba(236,91,43,0.65)] active:translate-y-0 active:scale-[0.975] whitespace-nowrap"
                    >
                      <span>{project.linkLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              {/* Three-Column Breakdown */}
              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 lg:mt-8 lg:grid-cols-3 lg:gap-8 lg:pt-7">
                <div>
                  <h3 className="text-xs font-bold text-[#FAB387]">{copy.overviewLabel}</h3>
                  <p className="mt-2 text-sm font-medium leading-[1.65] text-[#B8B8BC]">
                    {project.overview}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#FAB387]">{copy.architectureLabel}</h3>
                  <p className="mt-2 text-sm font-medium leading-[1.65] text-[#B8B8BC]">
                    {project.architecture}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#FAB387]">{copy.outcomeLabel}</h3>
                  <p className="mt-2 text-sm font-medium leading-[1.65] text-[#B8B8BC]">
                    {project.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-Screen Aligned Bottom Navigation Bar */}
          <footer className="shrink-0 border-t border-white/[0.08] bg-[#101012]/90 backdrop-blur-xl">
            <div className="mx-auto grid w-full max-w-[1080px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 py-3 sm:px-8 sm:py-4">
              <button
                type="button"
                disabled={!prevProject}
                onClick={() => prevProject && onSelectProject(prevProject.id)}
                className="group justify-self-start inline-flex min-h-[40px] max-w-full items-center gap-2 rounded-lg px-2.5 py-1.5 font-display text-xs font-bold text-[#CCCCCC] transition-all duration-150 hover:bg-[#1E1E1E] hover:text-[#FFF7F1] active:scale-[0.97] disabled:opacity-40 cursor-pointer sm:px-3"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 shrink-0 text-[#EC5B2B] transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {prevProject ? prevProject.title : copy.previousFallback}
                </span>
              </button>

              <span className="justify-self-center text-[11px] font-bold text-[#8A8A8A] tabular-nums whitespace-nowrap">
                {currentIndex + 1} / {projects.length}
              </span>

              <button
                type="button"
                disabled={!nextProject}
                onClick={() => nextProject && onSelectProject(nextProject.id)}
                className="group justify-self-end inline-flex min-h-[40px] max-w-full items-center gap-2 rounded-lg px-2.5 py-1.5 font-display text-xs font-bold text-[#CCCCCC] transition-all duration-150 hover:bg-[#1E1E1E] hover:text-[#FFF7F1] active:scale-[0.97] disabled:opacity-40 cursor-pointer sm:px-3"
              >
                <span className="truncate">
                  {nextProject ? nextProject.title : copy.nextFallback}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#EC5B2B] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
