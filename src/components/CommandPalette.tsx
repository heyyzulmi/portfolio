import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Filter, FolderOpen, Languages, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE_DETAILS, ProjectItem } from '../data/portfolioData';
import { UiCopy } from '../data/translations';
import { FilterCategory } from './BentoGrid';

interface CommandPaletteProps {
  isOpen: boolean;
  projects: ProjectItem[];
  copy: UiCopy['command'];
  onClose: () => void;
  onInspectProject: (id: string) => void;
  onSelectFilter: (cat: FilterCategory) => void;
  onCopyEmail: () => void;
  onToggleLanguage: () => void;
}

interface CommandEntry {
  id: string;
  group: string;
  label: string;
  subtitle: string;
  keywords: string;
  icon: 'project' | 'filter' | 'copy' | 'link' | 'lang';
  action: () => void;
}

export function CommandPalette({
  isOpen,
  projects,
  copy,
  onClose,
  onInspectProject,
  onSelectFilter,
  onCopyEmail,
  onToggleLanguage,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<CommandEntry[]>(() => {
    const projectEntries: CommandEntry[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: copy.groups.projects,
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
        group: copy.groups.filters,
        label: copy.entries.showAllLabel,
        subtitle: copy.entries.showAllSub,
        keywords: copy.entries.showAllKw,
        icon: 'filter',
        action: () => {
          onSelectFilter('all');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-software',
        group: copy.groups.filters,
        label: copy.entries.softwareLabel,
        subtitle: copy.entries.softwareSub,
        keywords: 'software perangkat lunak python typescript tauri react waybar',
        icon: 'filter',
        action: () => {
          onSelectFilter('software');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-hardware',
        group: copy.groups.filters,
        label: copy.entries.hardwareLabel,
        subtitle: copy.entries.hardwareSub,
        keywords: 'hardware perangkat keras electronics arduino esp8266 sensor breadboard',
        icon: 'filter',
        action: () => {
          onSelectFilter('hardware');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'filter-media',
        group: copy.groups.filters,
        label: copy.entries.mediaLabel,
        subtitle: copy.entries.mediaSub,
        keywords: copy.entries.mediaKw,
        icon: 'filter',
        action: () => {
          onSelectFilter('media');
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'jump-trajectory',
        group: copy.groups.filters,
        label: copy.entries.mapLabel,
        subtitle: copy.entries.mapSub,
        keywords: copy.entries.mapKw,
        icon: 'link',
        action: () => {
          document.getElementById('trajectory')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'switch-language',
        group: copy.groups.filters,
        label: copy.entries.switchLangLabel,
        subtitle: copy.entries.switchLangSub,
        keywords: copy.entries.switchLangKw,
        icon: 'lang',
        action: () => {
          onToggleLanguage();
          onClose();
        },
      },
    ];

    const aboutEntries: CommandEntry[] = [
      {
        id: 'jump-about',
        group: copy.groups.about,
        label: copy.entries.aboutLabel,
        subtitle: copy.entries.aboutSub,
        keywords: copy.entries.aboutKw,
        icon: 'link',
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: copy.groups.about,
        label: `${copy.entries.copyEmailPrefix} (${PROFILE_DETAILS.email})`,
        subtitle: copy.entries.copyEmailSub,
        keywords: copy.entries.copyEmailKw,
        icon: 'copy',
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-github',
        group: copy.groups.about,
        label: `GitHub (${PROFILE_DETAILS.githubHandle})`,
        subtitle: copy.entries.githubSub,
        keywords: 'about tentang github code repositories heyyzulmi',
        icon: 'link',
        action: () => {
          window.open(PROFILE_DETAILS.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-instagram',
        group: copy.groups.about,
        label: `Instagram (${PROFILE_DETAILS.instagramHandle})`,
        subtitle: copy.entries.instagramSub,
        keywords: 'about tentang instagram visual art social heyyzulmi',
        icon: 'link',
        action: () => {
          window.open(PROFILE_DETAILS.instagramUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...projectEntries, ...navigationEntries, ...aboutEntries];
  }, [projects, copy, onInspectProject, onSelectFilter, onCopyEmail, onToggleLanguage, onClose]);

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
          aria-label={copy.dialogAria}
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
                placeholder={copy.placeholder}
                className="w-full bg-transparent text-sm font-medium text-[#FFF7F1] placeholder:text-[#8A8A8A] focus:outline-none"
                aria-label={copy.searchAria}
              />
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8A8A8A] transition-all duration-150 hover:bg-[#1E1E1E] hover:text-[#EEEEEE] active:scale-[0.94] cursor-pointer"
                aria-label={copy.closeAria}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm font-medium text-[#8A8A8A]">
                  {copy.emptyPrefix}&ldquo;{query}&rdquo;{copy.emptySuffix}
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
                      className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-all duration-100 active:scale-[0.99] cursor-pointer ${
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
                          {entry.icon === 'lang' && <Languages className="h-3.5 w-3.5" />}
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
              <span>{copy.footerNavHint}</span>
              <span>{copy.footerEscHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
