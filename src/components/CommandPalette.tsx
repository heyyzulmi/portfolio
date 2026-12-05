import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Filter, FolderOpen, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE_DETAILS, ProjectItem } from '../data/portfolioData';
import { FilterCategory } from './BentoGrid';

interface CommandPaletteProps {
  isOpen: boolean;
  projects: ProjectItem[];
  onClose: () => void;
  onInspectProject: (id: string) => void;
  onSelectFilter: (cat: FilterCategory) => void;
  onCopyEmail: () => void;
}

interface CommandEntry {
  id: string;
  group: 'Projects' | 'Filters & Sections' | 'Contact';
  label: string;
  subtitle: string;
  keywords: string;
  icon: 'project' | 'filter' | 'copy' | 'link';
  action: () => void;
}

export function CommandPalette({
  isOpen,
  projects,
  onClose,
  onInspectProject,
  onSelectFilter,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<CommandEntry[]>(() => {
    const projectEntries: CommandEntry[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      subtitle: `${project.categoryLabel} · ${project.tools.slice(0, 3).join(', ')}`,
      keywords: [
        project.title,
        project.categoryLabel,
        project.summary,
        ...project.tools,
        ...project.keywords,
      ]
        .join(' ')
        .toLowerCase(),
      icon: 'project',
      action: () => {
        onInspectProject(project.id);
        onClose();
      },
    }));

    const navigationEntries: CommandEntry[] = [
      {
        id: 'filter-all',
        group: 'Filters & Sections',
        label: 'Show All Work',
        subtitle: 'Reset discipline filter in Bento Grid',
        keywords: 'all work reset filter bento',
        icon: 'filter',
        action: () => {
          onSelectFilter('all');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-software',
        group: 'Filters & Sections',
        label: 'Filter: Software Projects',
        subtitle: 'Hydroscan, Second Brain, Desktop Ricing',
        keywords: 'software python typescript tauri react waybar',
        icon: 'filter',
        action: () => {
          onSelectFilter('software');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-hardware',
        group: 'Filters & Sections',
        label: 'Filter: Embedded Hardware',
        subtitle: 'Arduino Nano, ESP8266, HC-SR04, I2C LCD',
        keywords: 'hardware electronics arduino esp8266 sensor breadboard',
        icon: 'filter',
        action: () => {
          onSelectFilter('hardware');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-media',
        group: 'Filters & Sections',
        label: 'Filter: Creative Media & Art',
        subtitle: 'DaVinci Resolve 21, Blender, Acrylic & Calligraphy',
        keywords: 'media art davinci blender figma painting calligraphy jambi',
        icon: 'filter',
        action: () => {
          onSelectFilter('media');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'jump-trajectory',
        group: 'Filters & Sections',
        label: 'Jump to Flight Map (Jambi → Bandung)',
        subtitle: 'Indonesia trajectory from Jambi to ITB Bandung',
        keywords: 'map indonesia flight jambi bandung itb route trajectory',
        icon: 'link',
        action: () => {
          document.getElementById('trajectory')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'jump-about',
        group: 'Filters & Sections',
        label: 'Jump to Background',
        subtitle: 'Attaufiq Senior High School · Jambi · ITB STEI-K',
        keywords: 'about background jambi attaufiq osis itb stei-k zulmi',
        icon: 'link',
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const contactEntries: CommandEntry[] = [
      {
        id: 'copy-email',
        group: 'Contact',
        label: `Copy Email (${PROFILE_DETAILS.email})`,
        subtitle: 'Copy direct email address to clipboard',
        keywords: 'email mail contact norlion norlionxd copy',
        icon: 'copy',
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Contact',
        label: `GitHub (${PROFILE_DETAILS.githubHandle})`,
        subtitle: 'Open GitHub profile in a new tab',
        keywords: 'github code repositories heyyzulmi',
        icon: 'link',
        action: () => {
          window.open(PROFILE_DETAILS.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-instagram',
        group: 'Contact',
        label: `Instagram (${PROFILE_DETAILS.instagramHandle})`,
        subtitle: 'Open Instagram profile in a new tab',
        keywords: 'instagram visual art social heyyzulmi',
        icon: 'link',
        action: () => {
          window.open(PROFILE_DETAILS.instagramUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...projectEntries, ...navigationEntries, ...contactEntries];
  }, [projects, onInspectProject, onSelectFilter, onCopyEmail, onClose]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return entries;
    return entries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(trimmed) ||
        entry.subtitle.toLowerCase().includes(trimmed) ||
        entry.keywords.includes(trimmed)
    );
  }, [entries, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0A0A]/80 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-modal w-full max-w-xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#EC5B2B]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, tools, filters, or contact actions..."
                className="w-full bg-transparent text-sm font-medium text-[#FFF7F1] placeholder:text-[#8A8A8A] focus:outline-none"
                aria-label="Search command palette"
              />
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8A8A8A] transition-colors hover:bg-[#1E1E1E] hover:text-[#EEEEEE] cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm font-medium text-[#8A8A8A]">
                  No matching projects or actions found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((entry, idx) => {
                  const isHighlighted = idx === activeIndex;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={entry.action}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors duration-100 cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#1E1E1E] text-[#FFF7F1]'
                          : 'text-[#CCCCCC] hover:bg-[#1E1E1E]/60'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            isHighlighted
                              ? 'border-[#EC5B2B]/50 bg-[#EC5B2B]/15 text-[#EC5B2B]'
                              : 'border-white/[0.07] bg-[#141414] text-[#8A8A8A]'
                          }`}
                        >
                          {entry.icon === 'project' && <FolderOpen className="h-3.5 w-3.5" />}
                          {entry.icon === 'filter' && <Filter className="h-3.5 w-3.5" />}
                          {entry.icon === 'copy' && <Copy className="h-3.5 w-3.5" />}
                          {entry.icon === 'link' && <ArrowUpRight className="h-3.5 w-3.5" />}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-bold">{entry.label}</p>
                          <p className="truncate text-xs font-medium text-[#8A8A8A]">
                            {entry.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-[11px] font-bold text-[#8A8A8A]">
                        {entry.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#141414]/60 px-4 py-2.5 text-[11px] font-bold text-[#8A8A8A]">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
