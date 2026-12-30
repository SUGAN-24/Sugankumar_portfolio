import { motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="EPISODE 05 // CREDENTIALS"
          title="Certifications & Verified Training"
          description="Industry certifications, academic programming honors, and practical internship credentials."
          tone="dual"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioData.certifications.map((cert, index) => {
            const isCrimson = index % 2 === 1;
            return (
              <motion.article
                key={cert.id}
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
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCrimson
                          ? 'border-[#B71C1C]/70 bg-[#FF1744]/10 text-[#FF1744]'
                          : 'border-[#164B32] bg-[#00E676]/10 text-[#00E676]'
                      }`}
                    >
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#164B32] bg-[#050505] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#00E676] uppercase">
                      <ShieldCheck className="h-3 w-3" />
                      {cert.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm font-medium ${
                      isCrimson ? 'text-[#FF1744]' : 'text-[#00E676]'
                    }`}
                  >
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-sm text-[#A0A0A0]">{cert.credentialDetail}</p>
                </div>

                <div className="mt-6 border-t border-[#164B32] pt-4">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#00E676] transition hover:text-[#FF1744]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#A0A0A0]">
                      Verified credential • URL slot ready in portfolio config
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
