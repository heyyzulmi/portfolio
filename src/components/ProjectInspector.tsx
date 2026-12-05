import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectInspectorProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

export function ProjectInspector({
  project,
  projects,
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-modal relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8A8A8A]">
                <span className="text-[#FAB387]">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">{project.role}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141414]/80 text-[#EEEEEE] transition-colors hover:border-[#EC5B2B]/50 hover:text-[#FFF7F1] cursor-pointer"
                aria-label="Close project inspector"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="h-60 w-full overflow-hidden border-b border-white/[0.07] sm:h-72">
                <ResilientImage
                  src={project.imagePath}
                  alt={project.imageAlt}
                  title={project.title}
                  className={project.imagePosition === 'top' ? 'object-top' : 'object-center'}
                />
              </div>

              <div className="p-6 md:p-8">
                <h2
                  id="inspector-title"
                  className="font-display text-2xl font-bold tracking-[-0.025em] text-[#FFF7F1] md:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#CCCCCC]">
                  {project.summary}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/[0.07] pt-6 md:grid-cols-3">
                  <div>
                    <h3 className="text-xs font-bold text-[#FAB387]">Overview</h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#B8B8BC]">
                      {project.overview}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#FAB387]">Architecture &amp; Craft</h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#B8B8BC]">
                      {project.architecture}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#FAB387]">Outcome</h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#B8B8BC]">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-white/[0.07] pt-5">
                  <p className="text-xs font-bold text-[#8A8A8A]">Tools &amp; Materials</p>
                  <p className="mt-1.5 text-sm font-medium text-[#EEEEEE]">
                    {project.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] bg-[#141414]/60 px-6 py-3.5">
              <button
                type="button"
                disabled={!prevProject}
                onClick={() => prevProject && onSelectProject(prevProject.id)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 font-display text-xs font-bold text-[#CCCCCC] transition-colors hover:bg-[#1E1E1E] hover:text-[#FFF7F1] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#EC5B2B]" aria-hidden="true" />
                <span className="max-w-[140px] truncate">
                  {prevProject ? prevProject.title : 'Previous'}
                </span>
              </button>

              <span className="hidden text-[11px] font-bold text-[#8A8A8A] tabular-nums sm:inline">
                {currentIndex + 1} / {projects.length}
              </span>

              <button
                type="button"
                disabled={!nextProject}
                onClick={() => nextProject && onSelectProject(nextProject.id)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 font-display text-xs font-bold text-[#CCCCCC] transition-colors hover:bg-[#1E1E1E] hover:text-[#FFF7F1] disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="max-w-[140px] truncate">
                  {nextProject ? nextProject.title : 'Next'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#EC5B2B]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
