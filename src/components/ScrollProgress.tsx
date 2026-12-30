import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-[#101010]"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#00E676] via-[#39FF14] to-[#FF1744]"
      />
    </div>
  );
}
