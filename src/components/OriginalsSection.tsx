import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Info,
  Layers,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GitHubBrandIcon } from './SocialIcons';

export function OriginalsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="originals" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 03 // MY ORIGINALS"
          title="Featured Originals & Architecture"
          description="Select any production card to inspect its problem statement, architecture, technology stack, and source repository."
          tone="dual"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.projects.map((project, index) => {
            const inDev = project.status === 'In Development';
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group dual-accent-card flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  data-accent={inDev ? 'crimson' : undefined}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open details for ${project.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-[#050505] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
                >
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    width={1280}
                    height={720}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#050505]/25 to-transparent"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md border border-[#164B32] bg-[#050505]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white uppercase backdrop-blur-md">
                      {project.episodeNumber}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase backdrop-blur-md ${
                        inDev
                          ? 'border-[#FF1744]/65 bg-[#FF1744]/15 text-[#FF1744]'
                          : 'border-[#00E676]/55 bg-[#00E676]/15 text-[#00E676]'
                      }`}
                    >
                      {inDev ? <Clock className="h-2.5 w-2.5" /> : <Sparkles className="h-2.5 w-2.5" />}
                      {project.status}
                    </span>
                  </div>

                  {/* Hover play cue */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FF1744]/70 bg-[#050505]/90 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase shadow-[0_0_28px_-5px_rgba(255,23,68,0.65)] backdrop-blur-md">
                      <Play className="h-3.5 w-3.5 fill-[#FF1744] text-[#FF1744]" />
                      Inspect Episode
                    </span>
                  </div>
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p
                      className={`font-mono text-[11px] tracking-wider uppercase ${
                        inDev ? 'text-[#FF1744]' : 'text-[#00E676]'
                      }`}
                    >
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#A0A0A0]">
                      {project.overview}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech, tIdx) => (
                        <span
                          key={tech}
                          className={`rounded-md border bg-[#050505] px-2 py-0.5 font-mono text-[11px] text-white transition ${
                            tIdx % 2 === 1
                              ? 'border-[#5C121F] group-hover:border-[#FF1744]/60'
                              : 'border-[#164B32] group-hover:border-[#00E676]/60'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 && (
                        <span className="rounded-md border border-[#164B32] bg-[#050505] px-2 py-0.5 font-mono text-[11px] text-[#00E676]">
                          +{project.techStack.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#164B32] pt-4">
                    <button
                      type="button"
                      data-accent="crimson"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00E676] transition hover:text-[#FF1744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
                    >
                      <Info className="h-4 w-4" />
                      <span>Case Study</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#164B32] bg-[#050505] px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#00E676] hover:text-[#00E676]"
                      >
                        <GitHubBrandIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="rounded-full border border-[#B71C1C]/70 bg-[#FF1744]/10 px-3 py-1 font-mono text-[10px] text-[#FF1744]">
                        Concept / In Progress
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#164B32] bg-[#101010] shadow-[0_0_60px_-15px_rgba(0,230,118,0.28),0_0_50px_-18px_rgba(255,23,68,0.28)]"
            >
              {/* Modal Header Artwork */}
              <div className="relative aspect-[16/7] min-h-[210px] w-full overflow-hidden bg-[#050505]">
                <img
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover object-top opacity-60"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/85 to-[#050505]/30"
                />

                <button
                  type="button"
                  data-accent="crimson"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  autoFocus
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B71C1C]/70 bg-[#050505]/85 text-white backdrop-blur-md transition hover:border-[#FF1744] hover:text-[#FF1744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute right-6 bottom-5 left-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs tracking-widest text-[#00E676] uppercase">
                      {selectedProject.episodeNumber}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        selectedProject.status === 'In Development'
                          ? 'border-[#FF1744]/65 bg-[#FF1744]/15 text-[#FF1744]'
                          : 'border-[#00E676]/55 bg-[#00E676]/15 text-[#00E676]'
                      }`}
                    >
                      {selectedProject.status}
                    </span>
                  </div>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-display text-2xl font-extrabold text-white sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A0A0A0] sm:text-base">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="space-y-6 p-6 sm:p-8">
                {selectedProject.status === 'In Development' && (
                  <div className="flex items-start gap-3 rounded-xl border border-[#B71C1C]/70 bg-[#FF1744]/[0.06] p-4 text-sm text-white">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1744]" />
                    <p>
                      <strong className="text-[#FF1744]">Project in Development:</strong> ImpactIQ
                      is presented as an active architectural concept. Screenshots represent
                      conceptual design previews and no completion metrics are claimed.
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[#00E676] uppercase">
                    Project Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
                    {selectedProject.overview}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B71C1C]/60 bg-[#FF1744]/[0.04] p-5">
                    <h4 className="font-mono text-xs tracking-widest text-[#FF1744] uppercase">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#00E676]/45 bg-[#00E676]/[0.05] p-5">
                    <h4 className="font-mono text-xs tracking-widest text-[#00E676] uppercase">
                      Proposed Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs tracking-widest text-[#00E676] uppercase">
                    Key Highlights
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#A0A0A0]">
                    {selectedProject.highlights.map((item, hIdx) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            hIdx % 2 === 1 ? 'bg-[#FF1744]' : 'bg-[#00E676]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E676] uppercase">
                    <Layers className="h-3.5 w-3.5 text-[#FF1744]" />
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, idx) => (
                      <span
                        key={tech}
                        className={`rounded-lg border bg-[#050505] px-3 py-1.5 font-mono text-xs text-white ${
                          idx % 2 === 1 ? 'border-[#5C121F]' : 'border-[#164B32]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Screenshots */}
                <div>
                  <h4 className="mb-3 font-mono text-xs tracking-widest text-[#00E676] uppercase">
                    Visual Preview &amp; Screenshots
                  </h4>
                  <div className="grid gap-4">
                    {selectedProject.screenshots.map((shot) => (
                      <figure
                        key={shot.title}
                        className="overflow-hidden rounded-xl border border-[#164B32] bg-[#050505]"
                      >
                        <img
                          src={shot.image}
                          alt={shot.title}
                          className="aspect-video w-full object-cover"
                        />
                        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#164B32] px-4 py-2.5 text-xs text-[#A0A0A0]">
                          <span className="font-medium text-white">{shot.title}</span>
                          <span>{shot.caption}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#164B32] pt-5">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#00E676] px-5 py-2.5 text-sm font-bold text-[#050505] shadow-[0_0_25px_-6px_rgba(0,230,118,0.65)] transition hover:bg-[#39FF14]"
                    >
                      <GitHubBrandIcon className="h-4 w-4" />
                      <span>View Source on GitHub</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#FF1744]/10 px-4 py-2 text-xs font-mono text-[#FF1744]">
                      <Clock className="h-3.5 w-3.5" />
                      GitHub repository link will be published once development milestone is released
                    </span>
                  )}

                  <button
                    type="button"
                    data-accent="crimson"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-full border border-[#B71C1C]/70 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#FF1744] hover:text-[#FF1744]"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
