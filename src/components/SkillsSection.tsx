import { motion, useReducedMotion } from 'framer-motion';
import {
  Code,
  Cpu,
  Database,
  Globe,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Code> = {
  programming: Code,
  frontend: Globe,
  backend: Server,
  database: Database,
  tools: Wrench,
  'core-cs': Cpu,
  interests: Sparkles,
};

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 04 // TECHNICAL ARSENAL"
          title="Skills & Core Foundations"
          description="Languages, frameworks, databases, and engineering tooling I actively build and problem-solve with."
          tone="emerald"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code;
            const isWide = category.id === 'interests';
            const alternateCrimson = index % 2 === 1;

            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`glass-panel rounded-2xl p-6 ${
                  alternateCrimson
                    ? 'glass-panel-crimson-hover border-[#5C121F]'
                    : 'glass-panel-hover'
                } ${isWide ? 'sm:col-span-2 lg:col-span-3' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A0A0A0]">{category.subtitle}</p>
                  </div>
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#164B32] bg-[#00E676]/10 text-[#00E676]">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill, sIdx) => {
                    const redHover = (index + sIdx) % 2 === 1;
                    return (
                      <span
                        key={skill}
                        className={`rounded-lg border bg-[#050505] px-3 py-1.5 font-mono text-xs text-white transition ${
                          redHover
                            ? 'border-[#5C121F] hover:border-[#FF1744] hover:bg-[#FF1744]/10 hover:text-[#FF1744]'
                            : 'border-[#164B32] hover:border-[#00E676] hover:bg-[#00E676]/10 hover:text-[#00E676]'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
