import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { PortraitFrame } from './PortraitFrame';
import { GitHubBrandIcon, LeetCodeBrandIcon, LinkedInBrandIcon } from './SocialIcons';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { profile, social, brand } = portfolioData;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24"
    >
      {/* Subtle emerald + crimson dual ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full bg-[#00E676]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[#FF1744]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#164B32] bg-[#101010] px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-[#00E676] uppercase shadow-[0_0_20px_-8px_rgba(0,230,118,0.45)]">
              <Sparkles className="h-3 w-3 text-[#FF1744]" />
              {brand.signature}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A0A0A0]">
              <MapPin className="h-3.5 w-3.5 text-[#FF1744]" />
              {profile.location}
            </span>
          </div>

          <h1 className="font-display text-[clamp(1.38rem,5.4vw,2.6rem)] leading-[1.08] font-extrabold tracking-tight text-white uppercase sm:text-[2.75rem] lg:text-[2.85rem] xl:text-[3.15rem]">
            {profile.firstName}{' '}
            <span className="bg-gradient-to-r from-[#00E676] via-[#39FF14] to-[#FF1744] bg-clip-text text-transparent">
              {profile.lastInitial}
            </span>
          </h1>

          <p className="mt-4 text-lg font-medium tracking-wide sm:text-xl">
            <span className="text-[#00E676]">Full-Stack Developer</span>{' '}
            <span className="text-[#FF1744]">|</span>{' '}
            <span className="text-white">Java Programmer</span>
          </p>

          <blockquote className="mt-5 border-l-2 border-[#FF1744] pl-4 font-serif-editorial text-2xl italic tracking-wide text-white sm:text-3xl">
            “{profile.tagline}”
          </blockquote>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            B.E. Computer Science &amp; Engineering undergraduate ({profile.duration}) at{' '}
            <span className="font-medium text-white">{profile.college}</span>. Focused on{' '}
            <span className="text-[#00E676]">full-stack web architecture</span>,{' '}
            <span className="text-[#FF1744]">Java engineering</span>, and{' '}
            <span className="text-[#00E676]">AI-powered applications</span>.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={() => scrollToSection('originals')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#00E676] px-6 py-3 text-sm font-bold text-[#050505] shadow-[0_0_32px_-6px_rgba(0,230,118,0.7)] transition hover:bg-[#39FF14] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#39FF14]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={profile.resume.pdfUrl}
              download={profile.resume.fileName}
              className="inline-flex items-center gap-2 rounded-full border border-[#164B32] bg-[#101010] px-6 py-3 text-sm font-medium text-white transition hover:border-[#00E676] hover:text-[#00E676] hover:shadow-[0_0_24px_-8px_rgba(0,230,118,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <Download className="h-4 w-4 text-[#00E676]" />
              <span>Download Resume</span>
            </MagneticButton>

            <div data-accent="crimson" className="inline-block">
              <MagneticButton
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-[#B71C1C]/70 bg-[#101010]/70 px-5 py-3 text-sm font-medium text-white transition hover:border-[#FF1744] hover:text-[#FF1744] hover:shadow-[0_0_24px_-8px_rgba(255,23,68,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
              >
                <Mail className="h-4 w-4 text-[#FF1744]" />
                <span>Contact Me</span>
              </MagneticButton>
            </div>
          </div>

          {/* Alternating Green & Red Hover Social Profiles */}
          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-widest text-[#A0A0A0] uppercase">
              Profiles
            </span>
            <span className="h-px w-6 bg-gradient-to-r from-[#00E676] to-[#FF1744]" />
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#164B32] bg-[#101010] text-white transition hover:border-[#00E676] hover:text-[#00E676] hover:shadow-[0_0_20px_-6px_rgba(0,230,118,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <GitHubBrandIcon className="h-4 w-4" />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-accent="crimson"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B71C1C]/60 bg-[#101010] text-white transition hover:border-[#FF1744] hover:text-[#FF1744] hover:shadow-[0_0_20px_-6px_rgba(255,23,68,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1744]"
            >
              <LinkedInBrandIcon className="h-4 w-4" />
            </a>
            <a
              href={social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#164B32] bg-[#101010] text-white transition hover:border-[#00E676] hover:text-[#00E676] hover:shadow-[0_0_20px_-6px_rgba(0,230,118,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <LeetCodeBrandIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#00E676]/22 via-transparent to-[#FF1744]/20 blur-2xl"
            />
            <PortraitFrame variant="hero" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
