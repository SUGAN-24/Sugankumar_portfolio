import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';
import {
  GitHubBrandIcon,
  LeetCodeBrandIcon,
  LinkedInBrandIcon,
} from './SocialIcons';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { social, profile, closingQuote } = portfolioData;

  const handleCopyEmail = async () => {
    if (!social.email) return;
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          episode="FINALE // LET'S CONNECT"
          title="Contact & Collaboration"
          description="Open to software engineering internships, full-stack projects, and meaningful technical conversations."
          tone="dual"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#00E676]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FF1744]/10 blur-3xl"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#164B32] bg-[#050505] px-3.5 py-1 font-mono text-xs text-[#00E676]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{profile.location}</span>
                </span>
                {social.phone && (
                  <a
                    href={`tel:${social.phone.replace(/\s+/g, '')}`}
                    data-accent="crimson"
                    className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#050505] px-3.5 py-1 font-mono text-xs text-white transition hover:border-[#FF1744] hover:text-[#FF1744]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#FF1744]" />
                    <span>{social.phone}</span>
                  </a>
                )}
              </div>

              <blockquote className="mt-6 border-l-2 border-[#FF1744] pl-4 font-serif-editorial text-3xl leading-tight italic text-white sm:text-4xl lg:text-5xl">
                “{closingQuote}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {social.email && (
                  <>
                    <MagneticButton
                      href={`mailto:${social.email}`}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#00E676] px-6 py-3 text-sm font-bold text-[#050505] shadow-[0_0_32px_-6px_rgba(0,230,118,0.75)] transition hover:bg-[#39FF14]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email {profile.shortName}</span>
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-[#164B32] bg-[#050505] px-5 py-3 text-sm font-medium text-white transition hover:border-[#00E676] hover:text-[#00E676]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#39FF14]" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#00E676]" />
                      )}
                      <span>{copied ? 'Email Copied' : social.email}</span>
                    </button>
                  </>
                )}

                <div data-accent="crimson" className="inline-block">
                  <MagneticButton
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#050505] px-6 py-3 text-sm font-medium text-white transition hover:border-[#FF1744] hover:text-[#FF1744] hover:shadow-[0_0_24px_-8px_rgba(255,23,68,0.5)]"
                  >
                    <LinkedInBrandIcon className="h-4 w-4 text-[#FF1744]" />
                    <span>Message on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF1744]" />
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Direct Profile Links (alternating green & red hover) */}
            <div className="space-y-3 lg:col-span-5">
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-accent="crimson"
                className="group flex items-center justify-between rounded-2xl border border-[#5C121F] bg-[#050505] p-4 transition hover:border-[#FF1744] hover:shadow-[0_0_24px_-10px_rgba(255,23,68,0.45)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B71C1C]/70 bg-[#101010] text-[#FF1744]">
                    <LinkedInBrandIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white">LinkedIn</p>
                    <p className="font-mono text-xs text-[#A0A0A0]">sugankumar-s</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A0A0A0] transition group-hover:text-[#FF1744]" />
              </a>

              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#164B32] bg-[#050505] p-4 transition hover:border-[#00E676] hover:shadow-[0_0_24px_-10px_rgba(0,230,118,0.4)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#164B32] bg-[#101010] text-[#00E676]">
                    <GitHubBrandIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white">GitHub</p>
                    <p className="font-mono text-xs text-[#A0A0A0]">github.com/SUGAN-24</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A0A0A0] transition group-hover:text-[#00E676]" />
              </a>

              <a
                href={social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-accent="crimson"
                className="group flex items-center justify-between rounded-2xl border border-[#5C121F] bg-[#050505] p-4 transition hover:border-[#FF1744] hover:shadow-[0_0_24px_-10px_rgba(255,23,68,0.45)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B71C1C]/70 bg-[#101010] text-[#FF1744]">
                    <LeetCodeBrandIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-white">LeetCode</p>
                    <p className="font-mono text-xs text-[#A0A0A0]">u/SUGANKUMAR-S</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#A0A0A0] transition group-hover:text-[#FF1744]" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
