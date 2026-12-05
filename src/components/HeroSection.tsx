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
    <section id="top" className="mx-auto max-w-[1200px] px-6 pt-12 pb-8 md:pt-16 md:pb-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between py-2 lg:col-span-7">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 text-[13px] font-bold text-[#8A8A8A]"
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
              className="font-display text-[clamp(2.35rem,4.7vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#FFF7F1] text-balance"
            >
              Code, hardware, and visual media.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-lg text-[15px] font-medium leading-[1.6] text-[#A8A8AE]"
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
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EC5B2B] px-5 py-2.5 font-display text-sm font-bold text-[#0A0A0A] transition-colors duration-150 hover:bg-[#EE7948] whitespace-nowrap shrink-0"
            >
              <span>View Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.09] bg-[#141414]/80 px-4 py-2.5 text-sm font-semibold text-[#EEEEEE] transition-colors duration-150 hover:border-[#EC5B2B]/45 hover:bg-[#1E1E1E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#EC5B2B]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8A8A8A]" aria-hidden="true" />
                  <span>{PROFILE_DETAILS.email}</span>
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
            className="liquid-glass-interactive group relative flex h-full min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-2xl p-6 text-left cursor-pointer"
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
                <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#FFF7F1]">
                  {featuredProject.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#CCCCCC]">
                  {featuredProject.tagline}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#141414]/80 text-[#EEEEEE] transition-colors duration-150 group-hover:border-[#EC5B2B] group-hover:text-[#EC5B2B]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
