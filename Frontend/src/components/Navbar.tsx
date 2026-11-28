import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface ProjectNavItem {
  name: string;
  href: string;
}

const PROJECTS: ProjectNavItem[] = [
  { name: 'DJPlace', href: '/#projet-djplace' },
  { name: 'BuyLogic', href: '/#projet-buylogic' },
  { name: 'SolvHub', href: '/#projet-solvhub' },
  { name: 'Permis du Père Noël', href: '/#projet-permis-du-pere-noel' },
  { name: 'Lettre Petite Souris', href: '/#projet-lettre-petite-souris' },
];

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isMobileProjectsOpen, setIsMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProjectsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProjectsOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    setIsProjectsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsProjectsOpen(false);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-3.5 group">
          <div className="h-10 w-10 sm:h-11 sm:w-11 flex items-center justify-center shrink-0">
            <img 
              src="/cubtaik-favicon-256.png" 
              alt="CubTaik Icon" 
              className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform duration-200" 
            />
          </div>

          <span className="font-extrabold text-2xl sm:text-3xl tracking-widest text-slate-100 group-hover:text-emerald-400 transition-colors font-mono">
            CUB<span className="text-emerald-400">TAIK</span>
          </span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest text-slate-300">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center gap-1">
              <a
                href="/#projets"
                onClick={() => setIsProjectsOpen(false)}
                className="hover:text-emerald-400 transition-colors uppercase"
              >
                // Réalisations
              </a>
              <button
                type="button"
                onClick={() => setIsProjectsOpen((prev) => !prev)}
                aria-expanded={isProjectsOpen}
                aria-label="Ouvrir la liste des projets"
                className="p-1 text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isProjectsOpen ? 'rotate-180 text-emerald-400' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {isProjectsOpen && (
              <div className="absolute left-0 top-full pt-3 w-60 z-50">
                <div className="rounded-xl border border-slate-800 bg-slate-950/95 backdrop-blur-md shadow-2xl shadow-black/60 py-2">
                  <a
                    href="/#projets"
                    onClick={() => setIsProjectsOpen(false)}
                    className="block px-4 py-2 text-[11px] uppercase tracking-wider text-emerald-400/90 hover:bg-slate-900 hover:text-emerald-300 border-b border-slate-900 transition-colors"
                  >
                    // Tous les projets
                  </a>
                  <ul className="py-1">
                    {PROJECTS.map((project) => (
                      <li key={project.href}>
                        <a
                          href={project.href}
                          onClick={() => setIsProjectsOpen(false)}
                          className="flex items-center justify-between px-4 py-2 text-xs normal-case tracking-normal text-slate-300 hover:bg-slate-900 hover:text-emerald-400 transition-colors font-sans font-medium"
                        >
                          <span>{project.name}</span>
                          <span className="text-slate-600 font-mono text-[11px]">#</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <Link to="/blog" className="hover:text-emerald-400 transition-colors uppercase">
            // Tech_Feed
          </Link>
          <a href="/#a-propos" className="hover:text-emerald-400 transition-colors uppercase">
            // Studio
          </a>
          <a
            href="mailto:contact@cubtaik.fr"
            className="px-5 py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 font-sans text-xs uppercase"
          >
            Contact
          </a>
        </nav>

        {/* Bouton Mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-slate-100"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden border-b border-slate-900 bg-slate-950 px-4 pt-2 pb-6 flex flex-col gap-4 text-slate-300 font-mono text-sm">
          <div>
            <div className="flex items-center justify-between py-1">
              <a
                href="/#projets"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsMobileProjectsOpen(false);
                }}
                className="hover:text-emerald-400 uppercase"
              >
                // Réalisations
              </a>
              <button
                type="button"
                onClick={() => setIsMobileProjectsOpen((prev) => !prev)}
                aria-expanded={isMobileProjectsOpen}
                aria-label="Déplier les projets"
                className="p-1 text-slate-400 hover:text-emerald-400"
              >
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isMobileProjectsOpen ? 'rotate-180 text-emerald-400' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {isMobileProjectsOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-slate-800 flex flex-col gap-2 text-xs font-sans">
                {PROJECTS.map((project) => (
                  <a
                    key={project.href}
                    href={project.href}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsMobileProjectsOpen(false);
                    }}
                    className="py-1 text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {project.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald-400 py-1 uppercase">
            // Tech_Feed
          </Link>
          <a href="/#a-propos" onClick={() => setIsMenuOpen(false)} className="hover:text-emerald-400 py-1 uppercase">
            // Studio
          </a>
          <a
            href="mailto:contact@cubtaik.fr"
            className="inline-block text-center px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold font-sans text-xs uppercase"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
};