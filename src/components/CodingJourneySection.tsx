import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, TerminalSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GitHubBrandIcon, LeetCodeBrandIcon } from './SocialIcons';

export function CodingJourneySection() {
  const prefersReducedMotion = useReducedMotion();
  const { social, codingJourney } = portfolioData;

  return (
    <section id="coding" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 06 // CODING JOURNEY"
          title="Algorithms & Open-Source Practice"
          description={codingJourney.summary}
          tone="emerald"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Profile Cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* LeetCode Card (Crimson accent) */}
            <a
              href={social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              data-accent="crimson"
              className="group glass-panel glass-panel-crimson-hover block rounded-2xl border-[#5C121F] p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B71C1C]/70 bg-[#FF1744]/10 text-[#FF1744]">
                    <LeetCodeBrandIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#FF1744] uppercase">
                      LeetCode Profile
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      SUGANKUMAR-S
                    </h3>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#A0A0A0] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF1744]" />
              </div>
              <p className="mt-4 text-sm text-[#A0A0A0]">
                Practicing Data Structures, Algorithms, and problem-solving patterns in Java and C++.
              </p>
            </a>

            {/* GitHub Card (Emerald accent) */}
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-panel glass-panel-hover block rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#164B32] bg-[#00E676]/10 text-[#00E676]">
                    <GitHubBrandIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#00E676] uppercase">
                      GitHub Profile
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">@SUGAN-24</h3>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#A0A0A0] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00E676]" />
              </div>
              <p className="mt-4 text-sm text-[#A0A0A0]">
                Full-stack applications, AI-powered student mentors, and continuous engineering experiments.
              </p>
            </a>

            {/* Focus Areas */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E676] uppercase">
                <TerminalSquare className="h-4 w-4 text-[#FF1744]" />
                <span>Problem-Solving &amp; Engineering Focus</span>
              </div>
              <ul className="space-y-2.5 text-sm text-white">
                {codingJourney.focusAreas.map((area, idx) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        idx % 2 === 1 ? 'bg-[#FF1744]' : 'bg-[#00E676]'
                      }`}
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Featured GitHub Repositories */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E676] uppercase">
                  <FolderGit2 className="h-4 w-4 text-[#FF1744]" />
                  <span>Featured GitHub Repositories</span>
                </div>
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#A0A0A0] transition hover:text-[#00E676]"
                >
                  <span>All Repositories</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-6 space-y-4">
                {codingJourney.repositories.map((repo, rIdx) => {
                  const isRedHover = rIdx % 2 === 1;
                  return (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-accent={isRedHover ? 'crimson' : undefined}
                      className={`group block rounded-xl border bg-[#050505] p-5 transition ${
                        isRedHover
                          ? 'border-[#5C121F] hover:border-[#FF1744] hover:shadow-[0_0_26px_-10px_rgba(255,23,68,0.4)]'
                          : 'border-[#164B32] hover:border-[#00E676] hover:shadow-[0_0_26px_-10px_rgba(0,230,118,0.35)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className={`font-mono text-base font-semibold text-white ${
                            isRedHover
                              ? 'group-hover:text-[#FF1744]'
                              : 'group-hover:text-[#00E676]'
                          }`}
                        >
                          SUGAN-24/{repo.name}
                        </h4>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                            isRedHover
                              ? 'border-[#B71C1C]/70 bg-[#FF1744]/10 text-[#FF1744]'
                              : 'border-[#164B32] bg-[#00E676]/10 text-[#00E676]'
                          }`}
                        >
                          {repo.status}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                        {repo.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {repo.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#164B32] bg-[#101010] px-2.5 py-0.5 font-mono text-[11px] text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#164B32] bg-[#050505] px-4 py-3 text-xs font-mono text-[#A0A0A0]">
              Verified static profile links — no fabricated live statistics.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
