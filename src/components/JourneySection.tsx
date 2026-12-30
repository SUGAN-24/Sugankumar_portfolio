import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 02 // CHRONOLOGY"
          title="My Journey — Education & Experience"
          description="Academic milestones and hands-on industry exposure shaping my engineering foundation."
          tone="emerald"
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-[#00E676] before:via-[#164B32] before:to-[#FF1744] md:before:block">
          {portfolioData.journey.map((item, idx) => {
            const isInternship = item.type === 'Internship';
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative md:pl-14"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border md:flex ${
                    isInternship
                      ? 'border-[#FF1744] bg-[#FF1744]/20 shadow-[0_0_16px_rgba(255,23,68,0.65)]'
                      : 'border-[#164B32] bg-[#050505]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isInternship ? 'bg-[#FF1744]' : 'bg-[#00E676]'
                    }`}
                  />
                </div>

                <div
                  className={`glass-panel rounded-2xl p-6 sm:p-7 ${
                    isInternship
                      ? 'glass-panel-crimson-hover border-[#B71C1C]/75'
                      : 'glass-panel-hover'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] tracking-wider uppercase ${
                            isInternship
                              ? 'border-[#FF1744]/60 bg-[#FF1744]/15 text-[#FF1744]'
                              : 'border-[#164B32] bg-[#101010] text-white'
                          }`}
                        >
                          {isInternship ? (
                            <Briefcase className="h-3 w-3 text-[#FF1744]" />
                          ) : (
                            <GraduationCap className="h-3 w-3 text-[#00E676]" />
                          )}
                          {item.type}
                        </span>
                        <span className="font-mono text-xs text-[#A0A0A0]">{item.episode}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm font-medium ${
                          isInternship ? 'text-[#FF1744]' : 'text-[#00E676]'
                        }`}
                      >
                        {item.institution}
                      </p>
                    </div>

                    <div className="flex flex-col items-start text-left sm:items-end sm:text-right">
                      <span className="rounded-lg border border-[#164B32] bg-[#050505] px-3 py-1 font-mono text-xs text-white">
                        {item.period}
                      </span>
                      <span className="mt-2 font-mono text-xs font-medium text-[#00E676]">
                        {item.scoreOrFocus}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#A0A0A0]">
                        <MapPin className="h-3 w-3 text-[#FF1744]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-[#164B32] pt-4 text-sm text-[#A0A0A0]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isInternship ? 'bg-[#FF1744]' : 'bg-[#00E676]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
