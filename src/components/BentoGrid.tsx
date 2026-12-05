import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export type FilterCategory = 'all' | ProjectCategory;

interface BentoGridProps {
  projects: ProjectItem[];
  activeCategory: FilterCategory;
  onCategoryChange: (cat: FilterCategory) => void;
  onInspectProject: (id: string) => void;
}

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'software', label: 'Software' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'media', label: 'Media' },
];

interface BentoCardProps {
  project: ProjectItem;
  isWide: boolean;
  index: number;
  immediateEnter: boolean;
  onInspect: () => void;
}

function BentoCard({ project, isWide, index, immediateEnter, onInspect }: BentoCardProps) {
  return (
    <motion.button
      type="button"
      data-reveal="card"
      initial={{ opacity: 0, y: immediateEnter ? 14 : 24 }}
      {...(immediateEnter
        ? {
            animate: { opacity: 1, y: 0 },
            transition: {
              duration: 0.26,
              delay: Math.min(index, 5) * 0.04,
              ease: [0.16, 1, 0.3, 1],
            },
          }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.1 },
            transition: {
              duration: 0.5,
              delay: (index % 2) * 0.07,
              ease: [0.16, 1, 0.3, 1],
            },
          })}
      onClick={onInspect}
      className={`liquid-glass-interactive group relative flex min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-2xl text-left cursor-pointer ${
        isWide ? 'md:col-span-2 lg:col-span-2' : 'md:col-span-1 lg:col-span-1'
      }`}
    >
      <div className="relative h-56 w-full overflow-hidden border-b border-white/[0.06]">
        <ResilientImage
          src={project.imagePath}
          alt={project.imageAlt}
          title={project.title}
          className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            project.imagePosition === 'top' ? 'object-top' : 'object-center'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-transparent"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-4 px-6 py-5">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#8A8A8A]">
            {project.categoryLabel}
            <span className="mx-2 text-[#EC5B2B]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{project.year}</span>
          </p>
          <h3 className="mt-1 truncate font-display text-lg font-bold tracking-[-0.02em] text-[#FFF7F1]">
            {project.title}
          </h3>
          <p className="mt-0.5 truncate text-xs font-medium text-[#9A9AA0]">{project.tagline}</p>
        </div>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#8A8A8A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EC5B2B]"
          aria-hidden="true"
        />
      </div>
    </motion.button>
  );
}

export function BentoGrid({
  projects,
  activeCategory,
  onCategoryChange,
  onInspectProject,
}: BentoGridProps) {
  const initialCategoryRef = useRef(activeCategory);
  const [hasSwitchedFilter, setHasSwitchedFilter] = useState(false);

  useEffect(() => {
    if (activeCategory !== initialCategoryRef.current) {
      setHasSwitchedFilter(true);
    }
  }, [activeCategory]);

  const immediateEnter = hasSwitchedFilter || activeCategory !== initialCategoryRef.current;

  function handleSelectCategory(cat: FilterCategory) {
    if (cat !== activeCategory) {
      setHasSwitchedFilter(true);
      onCategoryChange(cat);
    }
  }

  return (
    <section id="work" className="mx-auto max-w-[1200px] px-6 py-10 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#FFF7F1]">
          Selected Work
        </h2>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/[0.08] bg-[#141414]/80 p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(option.id)}
                className={`relative min-h-[36px] rounded-lg px-3.5 py-1.5 font-display text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#FFF7F1]' : 'text-[#8A8A8A] hover:text-[#EEEEEE]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bento-filter-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-[#EC5B2B]/45 bg-[#1E1E1E]"
                  />
                )}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={immediateEnter ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <BentoCard
              key={project.id}
              project={project}
              index={index}
              immediateEnter={immediateEnter}
              isWide={activeCategory === 'all' && project.span === 'wide'}
              onInspect={() => onInspectProject(project.id)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
