import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DETAILS } from '../data/portfolioData';

interface AboutFooterProps {
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

export function AboutFooter({ onCopyEmail, copiedEmail }: AboutFooterProps) {
  return (
    <footer className="mx-auto max-w-[1200px] px-4 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-14">
      <motion.div
        id="about"
        data-reveal="border"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="liquid-glass grid grid-cols-1 gap-6 rounded-2xl p-5 sm:gap-8 sm:p-7 md:p-9 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#FFF7F1]">
            About Zulmi
          </h2>
          <p className="mt-3 max-w-xl text-sm font-medium leading-[1.7] text-[#A8A8AE]">
            10th-grade student at Attaufiq Senior High School in Kota Jambi (OSIS Media &amp;
            Publication · co-Electric Monitor), aiming for Informatics at ITB STEI-K and
            commercial aviation.
          </p>
        </div>

        <div
          id="contact"
          className="flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-5 sm:pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
        >
          <button
            type="button"
            data-reveal="card"
            onClick={onCopyEmail}
            className="group flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-white/[0.09] bg-[#141414]/80 px-4 py-2.5 text-sm font-semibold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/50 hover:bg-[#1E1E1E] active:translate-y-0 active:scale-[0.985] cursor-pointer"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#EC5B2B]" aria-hidden="true" />
              <span className="truncate">{PROFILE_DETAILS.email}</span>
            </span>
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[#EC5B2B]" aria-hidden="true" />
            ) : (
              <Copy
                className="h-3.5 w-3.5 text-[#8A8A8A] transition-colors duration-150 group-hover:text-[#EC5B2B]"
                aria-hidden="true"
              />
            )}
          </button>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={PROFILE_DETAILS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal="card"
              className="group flex min-h-[44px] items-center justify-between rounded-xl border border-white/[0.09] bg-[#141414]/70 px-4 py-2.5 font-display text-sm font-bold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/45 hover:bg-[#1E1E1E] active:translate-y-0 active:scale-[0.98]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#8A8A8A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EC5B2B]"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal="card"
              className="group flex min-h-[44px] items-center justify-between rounded-xl border border-white/[0.09] bg-[#141414]/70 px-4 py-2.5 font-display text-sm font-bold text-[#EEEEEE] transition-all duration-150 ease-out hover:-translate-y-[1px] hover:border-[#EC5B2B]/45 hover:bg-[#1E1E1E] active:translate-y-0 active:scale-[0.98]"
            >
              <span>Instagram</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#8A8A8A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EC5B2B]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 flex items-center justify-between px-1 text-xs font-bold text-[#8A8A8A]"
      >
        <span>Zulmi Novelo Ceisyar</span>
        <span className="hidden tabular-nums md:inline">⌘K</span>
      </motion.div>
    </footer>
  );
}
