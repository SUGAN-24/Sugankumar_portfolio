import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CinematicIntro } from './components/CinematicIntro';
import { CodingJourneySection } from './components/CodingJourneySection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OriginalsSection } from './components/OriginalsSection';
import { ParticleField } from './components/ParticleField';
import { ResumeSection } from './components/ResumeSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#050505] text-white">
        <ParticleField />
        <CustomCursor />

        <AnimatePresence mode="wait">
          {showIntro && (
            <CinematicIntro
              key="cinematic-intro"
              onComplete={() => setShowIntro(false)}
            />
          )}
        </AnimatePresence>

        {!showIntro && (
          <motion.div
            key="main-portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10"
          >
            <ScrollProgress />
            <Navbar
              onReplayIntro={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setShowIntro(true);
              }}
            />

            <main>
              <HeroSection />
              <AboutSection />
              <JourneySection />
              <OriginalsSection />
              <SkillsSection />
              <CertificationsSection />
              <CodingJourneySection />
              <ResumeSection />
              <ContactSection />
            </main>

            <Footer />
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
