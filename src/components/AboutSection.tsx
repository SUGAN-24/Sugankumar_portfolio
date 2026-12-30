import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Code2, Cpu, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [Code2, Terminal, Cpu, Cloud];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const { profile, about } = portfolioData;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode={about.episodeLabel}
          title="About Me — The Story"
          description={about.headline}
          tone="dual"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Dossier with green & red selected keywords */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-widest text-[#00E676] uppercase">
              Developer <span className="text-[#FF1744]">//</span> Profile
            </p>
            <p className="mt-4 text-base leading-relaxed text-white sm:text-[17px]">
              I am a <span className="text-[#00E676]">Computer Science undergraduate</span>{' '}
              passionate about <span className="text-[#FF1744]">software development</span>,{' '}
              problem-solving and building practical applications. I enjoy developing{' '}
              <span className="text-[#00E676]">full-stack web applications</span>, exploring{' '}
              <span className="text-[#FF1744]">AI-powered solutions</span> and continuously
              improving my programming skills. I am currently strengthening my knowledge of{' '}
              <span className="text-[#00E676]">Java</span>,{' '}
              <span className="text-[#00E676]">Data Structures and Algorithms</span>, web
              development, <span className="text-[#FF1744]">cloud computing</span> and software
              engineering.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#164B32] pt-6 text-sm">
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Degree
                </dt>
                <dd className="mt-1 font-medium text-white">B.E. CSE</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Graduation
                </dt>
                <dd className="mt-1 font-medium text-[#FF1744]">{profile.graduationYear}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  CGPA
                </dt>
                <dd className="mt-1 font-medium text-[#00E676]">{profile.cgpa}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Base
                </dt>
                <dd className="mt-1 font-medium text-white">Namakkal, IN</dd>
              </div>
            </dl>
          </motion.div>

          {/* 4 Engineering Pillars with alternating green/crimson hover */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              const isCrimson = index % 2 === 1;
              return (
                <motion.div
                  key={pillar.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`glass-panel flex flex-col justify-between rounded-2xl p-6 ${
                    isCrimson
                      ? 'glass-panel-crimson-hover border-[#5C121F]'
                      : 'glass-panel-hover'
                  }`}
                >
                  <div>
                    <div
                      className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCrimson
                          ? 'border-[#B71C1C]/70 bg-[#FF1744]/10 text-[#FF1744]'
                          : 'border-[#164B32] bg-[#00E676]/10 text-[#00E676]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
