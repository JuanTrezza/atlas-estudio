import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useGsapContext } from '../hooks/useGsapContext';
import { EASE_OUT, gsap } from '../lib/gsap';
import { lockScroll } from '../lib/scroll';

const NAV_ITEMS = [
  { to: '/', label: 'INICIO', num: '01' },
  { to: '/trabajos', label: 'TRABAJOS', num: '02' },
  { to: '/estudio', label: 'ESTUDIO', num: '03' },
  { to: '/servicios', label: 'SERVICIOS', num: '04' },
  { to: '/journal', label: 'JOURNAL', num: '05' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Apertura: el panel baja a pantalla completa y las opciones suben de a una
  // desde su máscara. El foco va al botón Cerrar desde el primer frame.
  useGsapContext(
    menuRef,
    ({ scope, reduced }) => {
      if (reduced) return;
      gsap
        .timeline()
        .from(scope, { yPercent: -100, duration: 0.55, ease: EASE_OUT })
        .from(
          scope.querySelectorAll('[data-menu-item]'),
          { yPercent: 110, duration: 0.7, ease: EASE_OUT, stagger: 0.06 },
          '-=0.3'
        )
        .from(scope.querySelectorAll('[data-menu-meta]'), { opacity: 0, duration: 0.4 }, '-=0.4');
    },
    [mobileMenuOpen]
  );

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Escape key & scroll lock for full-screen mobile menu
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const unlockScroll = lockScroll();
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface border-b border-outline px-gutter-md md:px-page-margin">
        <div className="flex items-center justify-between gap-gutter-md md:grid md:grid-cols-12 py-gutter-md">
          {/* Zone 1: Brand Wordmark */}
          <div className="min-w-0 col-span-6 md:col-span-3 flex items-center">
            <Link
              to="/"
              className="inline-flex items-center gap-gutter-sm text-on-surface hover:text-accent transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="18" height="18" />
                <line x1="10" y1="1" x2="10" y2="19" />
                <line x1="1" y1="10" x2="19" y2="10" />
                <circle cx="10" cy="10" r="4" />
              </svg>
              <span className="font-headline text-headline-md uppercase tracking-tight whitespace-nowrap shrink-0">
                ATLAS
              </span>
            </Link>
          </div>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Navegación Principal"
            className="col-span-6 hidden md:flex items-center justify-center gap-gutter-lg lg:gap-gutter-xl"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-label text-label-md uppercase whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-state-change ease-state-change ${
                    isActive
                      ? 'text-accent-ink border-b-2 border-accent'
                      : 'text-on-surface hover:text-accent border-b-2 border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Full-Screen Trigger */}
          <div className="shrink-0 col-span-6 md:col-span-3 flex items-center justify-end gap-gutter-sm">
            <NavLink
              to="/contacto"
              className={({ isActive }) =>
                `inline-flex items-center justify-center min-h-[40px] px-gutter-md py-gutter-sm border border-outline rounded-none font-label text-label-md uppercase tracking-widest transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-accent text-on-accent'
                    : 'bg-surface text-on-surface hover:bg-accent hover:text-on-accent'
                }`
              }
            >
              CONTACTO
            </NavLink>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="atlas-mobile-menu"
              aria-label="Abrir menú de navegación completo"
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-outline bg-surface text-on-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          ref={menuRef}
          id="atlas-mobile-menu"
          data-lenis-prevent=""
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          className="fixed inset-0 z-50 bg-surface-inverted text-on-surface-inverted flex flex-col justify-between p-gutter-lg md:hidden overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-gutter-md border-b border-muted-inverted">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-gutter-sm text-on-surface-inverted"
            >
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="18" height="18" />
                <line x1="10" y1="1" x2="10" y2="19" />
                <line x1="1" y1="10" x2="19" y2="10" />
                <circle cx="10" cy="10" r="4" />
              </svg>
              <span className="font-headline text-headline-md uppercase tracking-tight">
                ATLAS
              </span>
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Cerrar menú"
              className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md border border-muted-inverted text-on-surface-inverted hover:bg-accent hover:text-on-accent hover:border-accent font-label text-label-md uppercase transition-colors duration-state-change cursor-pointer"
            >
              <span>CERRAR</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Navegación móvil completa" className="py-gutter-xl flex flex-col gap-gutter-md">
            {[
              ...NAV_ITEMS,
              { to: '/contacto', label: 'CONTACTO', num: '06' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-baseline justify-between py-gutter-sm border-b border-muted-inverted/40 transition-colors duration-state-change ${
                    isActive ? 'text-accent' : 'text-on-surface-inverted hover:text-accent'
                  }`
                }
              >
                <span className="block overflow-hidden text-[42px] leading-none pt-[0.14em] -mt-[0.14em]">
                  <span
                    data-menu-item=""
                    className="block font-display text-[42px] leading-none uppercase tracking-tight"
                  >
                    {item.label}
                  </span>
                </span>
                <span className="font-label text-label-md tabular-nums text-muted-inverted">
                  {item.num}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* Studio Footer Metadata */}
          <div data-menu-meta="" className="pt-gutter-md border-t border-muted-inverted flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-on-surface-inverted">
              HOLA@ATLAS-ESTUDIO.EXAMPLE
            </span>
            <span className="font-label text-label-sm uppercase text-muted-inverted tabular-nums">
              34.6037° S, 58.3816° O — BUENOS AIRES, ARGENTINA
            </span>
          </div>
        </div>
      )}
    </>
  );
};
