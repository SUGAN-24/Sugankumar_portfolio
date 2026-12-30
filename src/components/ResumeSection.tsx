import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';

export function ResumeSection() {
  const prefersReducedMotion = useReducedMotion();
  const [showPreview, setShowPreview] = useState(false);
  const { profile } = portfolioData;
  const { resume } = profile;

  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 07 // THE COMPLETE STORY"
          title="Resume & Curriculum Vitae"
          description="Preview, download, or inspect my verified credentials in a dedicated viewer."
          tone="dual"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel overflow-hidden rounded-2xl"
        >
          {/* Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#164B32] bg-[#050505]/70 p-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#164B32] bg-[#00E676]/10 text-[#00E676]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {profile.fullName} — Resume
                </h3>
                <p className="font-mono text-xs text-[#00E676]">
                  Verified PDF document ready for preview &amp; download
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#164B32] bg-[#101010] px-4 py-2 text-xs font-medium text-white transition hover:border-[#00E676] hover:text-[#00E676]"
              >
                <Eye className="h-3.5 w-3.5 text-[#00E676]" />
                <span>{showPreview ? 'Hide Preview' : 'Preview Resume'}</span>
              </button>

              <MagneticButton
                href={resume.pdfUrl}
                download={resume.fileName}
                className="inline-flex items-center gap-2 rounded-full bg-[#00E676] px-5 py-2 text-xs font-bold text-[#050505] shadow-[0_0_26px_-6px_rgba(0,230,118,0.72)] transition hover:bg-[#39FF14]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </MagneticButton>

              <a
                href={resume.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-accent="crimson"
                className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#101010] px-4 py-2 text-xs font-medium text-white transition hover:border-[#FF1744] hover:text-[#FF1744]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#FF1744]" />
                <span>Open in New Tab</span>
              </a>
            </div>
          </div>

          {/* Viewer Body */}
          {showPreview ? (
            <div className="h-[700px] w-full bg-[#050505] p-4">
              <iframe
                src={resume.pdfUrl}
                title="Sugankumar S Resume PDF"
                className="h-full w-full rounded-xl border border-[#164B32]"
              />
            </div>
          ) : (
            <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Candidate
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {profile.fullName}
                </p>
                <p className="mt-1 text-sm text-[#A0A0A0]">{profile.fullTitle}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Education
                </p>
                <p className="mt-1 font-medium text-white">{profile.degree}</p>
                <p className="mt-1 text-sm text-[#A0A0A0]">
                  {profile.college} • <span className="text-[#00E676]">{profile.cgpa}</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-wider text-[#A0A0A0] uppercase">
                  Document Status
                </p>
                <p className="mt-1 text-sm font-medium text-[#00E676]">
                  Official Resume PDF attached &amp; ready
                </p>
                <p className="mt-1 text-xs text-[#FF1744]">
                  Click &ldquo;Preview Resume&rdquo; above to inspect inline
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
