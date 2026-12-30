import { Camera, ShieldCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface PortraitFrameProps {
  variant?: 'hero' | 'intro';
}

export function PortraitFrame({ variant = 'hero' }: PortraitFrameProps) {
  const { portrait, fullName, location } = portfolioData.profile;
  const isIntro = variant === 'intro';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#164B32] bg-[#101010] shadow-[0_0_55px_-14px_rgba(0,230,118,0.36),0_0_45px_-18px_rgba(255,23,68,0.28)] ${
        isIntro ? 'h-56 w-48 sm:h-64 sm:w-52' : 'aspect-[4/5] w-full max-w-[380px]'
      }`}
    >
      {/* Dual emerald + crimson studio rim lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-3xl bg-[radial-gradient(circle_at_top_left,rgba(0,230,118,0.22),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(255,23,68,0.2),transparent_55%)]"
      />

      {portrait.hasPortraitPhoto ? (
        <>
          <img
            src={portrait.imageUrl}
            alt={portrait.alt}
            width={800}
            height={1000}
            className="h-full w-full object-cover object-top"
            loading={isIntro ? 'eager' : 'lazy'}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/15 to-transparent"
          />

          {/* Bottom studio metadata bar */}
          <div className="absolute right-0 bottom-0 left-0 border-t border-[#164B32] bg-[#050505]/85 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="inline-flex items-center gap-1.5 truncate text-white">
                <ShieldCheck className="h-3 w-3 shrink-0 text-[#00E676]" />
                <span className="truncate">{isIntro ? 'Namakkal, IN' : location}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[#FF1744]">B.E. CSE ’27</span>
            </div>
          </div>
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-between p-5 text-center">
          <div className="flex w-full items-center justify-between text-[10px] font-mono tracking-[0.2em] text-[#00E676] uppercase">
            <span>STUDIO FRAME</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#164B32] bg-[#00E676]/10 px-2 py-0.5 text-[9px]">
              <Camera className="h-2.5 w-2.5" />
              PHOTO SLOT
            </span>
          </div>
          <p className="font-display text-sm font-bold text-white">{fullName}</p>
        </div>
      )}

      {/* Subtle inner gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#00E676]/25"
      />
    </div>
  );
}
