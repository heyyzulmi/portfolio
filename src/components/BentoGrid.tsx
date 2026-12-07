import { useEffect, useMemo, useRef, useState } from 'react';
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

type BentoSpan = 1 | 2 | 3;

const SPAN_CLASSES: Record<BentoSpan, string> = {
  1: 'col-span-1',
  2: 'col-span-1 md:col-span-2',
  3: 'col-span-1 md:col-span-2 lg:col-span-3',
};

function getGridColumns(): 1 | 2 | 3 {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 768px)').matches) return 2;
  return 1;
}

/**
 * Dynamically packs any number of projects into complete bento rows
 * with zero orphan holes on mobile (1 col), tablet (2 cols), and desktop (3 cols).
 */
function computeBentoSpans(items: ProjectItem[], cols: 1 | 2 | 3): BentoSpan[] {
  const n = items.length;
  if (n === 0) return [];
  if (cols === 1) return items.map(() => 1);

  const spans: BentoSpan[] = [];
  let i = 0;

  if (cols === 2) {
    while (i < n) {
      const rem = n - i;
      if (rem === 1) {
        spans.push(2);
        i += 1;
      } else if (rem === 2) {
        spans.push(1, 1);
        i += 2;
      } else if (items[i].span === 'wide') {
        spans.push(2);
        i += 1;
      } else {
        spans.push(1, 1);
        i += 2;
      }
    }
    return spans;
  }

  // cols === 3
  while (i < n) {
    const rem = n - i;
    if (rem === 1) {
      spans.push(3);
      i += 1;
    } else if (rem === 2) {
      if (items[i].span === 'compact' && items[i + 1].span === 'wide') {
        spans.push(1, 2);
      } else {
        spans.push(2, 1);
      }
      i += 2;
    } else if (rem === 3) {
      spans.push(1, 1, 1);
      i += 3;
    } else if (items[i].span === 'wide') {
      spans.push(2, 1);
      i += 2;
    } else if (items[i + 1].span === 'wide') {
      spans.push(1, 2);
      i += 2;
    } else if (rem === 4 && items[i + 2].span === 'wide') {
      spans.push(2, 1);
      i += 2;
    } else {
      spans.push(1, 1, 1);
      i += 3;
    }
  }

  return spans;
}

interface BentoCardProps {
  project: ProjectItem;
  span: BentoSpan;
  cols: 1 | 2 | 3;
  index: number;
  immediateEnter: boolean;
  onInspect: () => void;
}

function BentoCard({ project, span, cols, index, immediateEnter, onInspect }: BentoCardProps) {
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
              delay: (index % cols) * 0.06,
              ease: [0.16, 1, 0.3, 1],
            },
          })}
      whileHover={{ y: -2, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }}
      whileTap={{ scale: 0.988, y: 0, transition: { duration: 0.1, ease: 'easeOut' } }}
      onClick={onInspect}
      className={`liquid-glass-interactive group relative flex min-h-[270px] w-full flex-col justify-between overflow-hidden rounded-2xl text-left cursor-pointer sm:min-h-[300px] ${SPAN_CLASSES[span]}`}
    >
      <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.06] sm:h-56">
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

      <div className="relative z-10 flex items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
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
  const [cols, setCols] = useState<1 | 2 | 3>(() => getGridColumns());

  useEffect(() => {
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const updateCols = () => setCols(getGridColumns());

    updateCols();
    mdQuery.addEventListener('change', updateCols);
    lgQuery.addEventListener('change', updateCols);
    return () => {
      mdQuery.removeEventListener('change', updateCols);
      lgQuery.removeEventListener('change', updateCols);
    };
  }, []);

  useEffect(() => {
    if (activeCategory !== initialCategoryRef.current) {
      setHasSwitchedFilter(true);
    }
  }, [activeCategory]);

  const immediateEnter = hasSwitchedFilter || activeCategory !== initialCategoryRef.current;

  const projectSpans = useMemo(() => computeBentoSpans(projects, cols), [projects, cols]);

  function handleSelectCategory(cat: FilterCategory) {
    if (cat !== activeCategory) {
      setHasSwitchedFilter(true);
      onCategoryChange(cat);
    }
  }

  return (
    <section id="work" className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#FFF7F1]">
          Selected Work
        </h2>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="grid w-full grid-cols-4 items-center gap-1 rounded-xl border border-white/[0.08] bg-[#141414]/80 p-1 sm:inline-flex sm:w-fit"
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
                className={`relative min-h-[38px] rounded-lg px-2.5 py-1.5 font-display text-xs font-bold transition-all duration-150 active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-[36px] sm:px-3.5 ${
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
              span={projectSpans[index] ?? 1}
              cols={cols}
              index={index}
              immediateEnter={immediateEnter}
              onInspect={() => onInspectProject(project.id)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
