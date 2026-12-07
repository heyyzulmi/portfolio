import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DETAILS, ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  featuredProject: ProjectItem;
  onInspectProject: (id: string) => void;
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

export function HeroSection({
  featuredProject,
  onInspectProject,
  onCopyEmail,
  copiedEmail,
}: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-4 pt-8 pb-6 sm:px-6 md:pt-16 md:pb-12">
      <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between py-1 sm:py-2 lg:col-span-7">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3.5 text-[13px] font-bold text-[#8A8A8A] sm:mb-4"
            >
              Kota Jambi
              <span className="mx-2 text-[#EC5B2B]" aria-hidden="true">
                ·
              </span>
              Attaufiq Senior High
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.15rem,4.7vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#FFF7F1] text-balance"
            >
              Code, hardware, and visual media.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-lg text-[15px] font-medium leading-[1.6] text-[#A8A8AE] sm:mt-5"
            >
              Zulmi — tenth-grade builder crafting Tauri apps, ESP8266 prototypes, and mixed-media
              visuals toward ITB STEI-K.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8"
          >
            <a
              href="#work"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EC5B2B] px-5 py-2.5 font-display text-sm font-bold text-[#0A0A0A] shadow-[0_8px_24px_-12px_rgba(236,91,43,0.55)] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:bg-[#EE7948] hover:shadow-[0_12px_28px_-10px_rgba(236,91,43,0.65)] active:translate-y-0 active:scale-[0.975] whitespace-nowrap shrink-0"
            >
              <span>View Work</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="group inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl border border-white/[0.09] bg-[#141414]/80 px-4 py-2.5 text-sm font-semibold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/45 hover:bg-[#1E1E1E] active:translate-y-0 active:scale-[0.975] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#EC5B2B]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 shrink-0 text-[#8A8A8A] transition-colors duration-150 group-hover:text-[#EC5B2B]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{PROFILE_DETAILS.email}</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right Column: Visual-First Featured Liquid-Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <button
            type="button"
            data-reveal="card"
            onClick={() => onInspectProject(featuredProject.id)}
            className="liquid-glass-interactive group relative flex h-full min-h-[250px] w-full flex-col justify-end overflow-hidden rounded-2xl p-5 text-left transition-all duration-200 ease-out hover:-translate-y-[2px] active:translate-y-0 active:scale-[0.99] cursor-pointer sm:min-h-[300px] sm:p-6"
          >
            <div className="absolute inset-0">
              <ResilientImage
                src={featuredProject.imagePath}
                alt={featuredProject.imageAlt}
                title={featuredProject.title}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/35 to-transparent"
              />
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#FAB387]">
                  Featured · <span className="tabular-nums">{featuredProject.year}</span>
                </p>
                <h2 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-[#FFF7F1] sm:text-2xl">
                  {featuredProject.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#CCCCCC]">
                  {featuredProject.tagline}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#141414]/80 text-[#EEEEEE] transition-all duration-150 group-hover:border-[#EC5B2B] group-hover:text-[#EC5B2B]">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
