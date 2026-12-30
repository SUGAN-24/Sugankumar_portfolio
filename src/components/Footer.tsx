import { portfolioData } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#164B32] bg-[#050505] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-wider text-white">
            {portfolioData.brand.monogram}{' '}
            <span className="text-[#FF1744]">|</span>{' '}
            <span className="text-[#00E676]">{portfolioData.brand.roleTitle}</span>
          </p>
          <p className="mt-1 font-mono text-xs text-[#A0A0A0]">
            {portfolioData.profile.fullName} • {portfolioData.profile.location}
          </p>
        </div>

        <p className="font-mono text-xs text-[#A0A0A0]">
          © {year}{' '}
          <span className="bg-gradient-to-r from-[#00E676] to-[#FF1744] bg-clip-text font-semibold text-transparent">
            {portfolioData.profile.fullName}
          </span>
          . Crafted as an Original Developer Experience.
        </p>
      </div>
    </footer>
  );
}
