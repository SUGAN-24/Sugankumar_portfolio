import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  episode: string;
  title: string;
  description?: string;
  tone?: 'emerald' | 'dual';
}

export function SectionHeading({
  episode,
  title,
  description,
  tone = 'dual',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl sm:mb-12"
    >
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span
          className={`h-2 w-2 rounded-full ${
            tone === 'dual'
              ? 'bg-[#FF1744] shadow-[0_0_12px_#FF1744]'
              : 'bg-[#00E676] shadow-[0_0_12px_#00E676]'
          }`}
        />
        <span className="font-mono text-xs tracking-[0.26em] text-[#00E676] uppercase">
          {episode}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        <span
          className={
            tone === 'dual' ? 'heading-dual-gradient' : 'heading-emerald-gradient'
          }
        >
          {title}
        </span>
      </h2>

      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3 h-[2px] w-32 origin-left ${
          tone === 'dual'
            ? 'bg-gradient-to-r from-[#00E676] via-[#FF1744] to-transparent'
            : 'bg-gradient-to-r from-[#00E676] via-[#39FF14] to-transparent'
        }`}
      />

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
