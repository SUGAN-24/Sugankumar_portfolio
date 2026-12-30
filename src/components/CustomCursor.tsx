import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pointerTone, setPointerTone] = useState<'default' | 'green' | 'red'>('default');
  const [isDesktop, setIsDesktop] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateDevice = () => setIsDesktop(media.matches);
    updateDevice();
    media.addEventListener('change', updateDevice);
    return () => media.removeEventListener('change', updateDevice);
  }, []);

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea');
      if (!interactive) {
        setPointerTone('default');
      } else if (interactive.closest('[data-accent="crimson"]')) {
        setPointerTone('red');
      } else {
        setPointerTone('green');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, isDesktop, prefersReducedMotion, visible]);

  if (!isDesktop || prefersReducedMotion || !visible) return null;

  const isActive = pointerTone !== 'default';
  const borderColor =
    pointerTone === 'red'
      ? 'rgba(255, 23, 68, 0.85)'
      : pointerTone === 'green'
        ? 'rgba(0, 230, 118, 0.85)'
        : 'rgba(22, 75, 50, 0.9)';
  const bgColor =
    pointerTone === 'red'
      ? 'rgba(255, 23, 68, 0.08)'
      : pointerTone === 'green'
        ? 'rgba(0, 230, 118, 0.08)'
        : 'transparent';

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-50" aria-hidden="true">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isActive ? 42 : 26,
          height: isActive ? 42 : 26,
          borderColor,
          backgroundColor: bgColor,
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 rounded-full border backdrop-blur-[1px]"
      />
    </div>
  );
}
