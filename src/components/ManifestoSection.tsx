import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TextReveal } from './MotionPrimitives';

export const ManifestoSection: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="relative px-gutter-md md:px-page-margin py-section border-b border-outline"
    >
      <span
        aria-hidden="true"
        className="absolute top-3 left-4 md:left-6 font-label text-label-sm text-on-surface select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute top-3 right-4 md:right-6 font-label text-label-sm text-on-surface select-none"
      >
        +
      </span>

      <div className="grid grid-cols-12 gap-gutter-lg items-start">
        <div className="col-span-12 md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-on-surface">
            (02) MANIFIESTO
          </span>
          <span className="font-label text-label-sm uppercase text-muted">
            POSTURA EDITORIAL
          </span>

          {/* Geometric Registration Diagram */}
          <div className="mt-gutter-lg hidden md:block border border-outline p-gutter-md bg-surface w-40">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-auto block"
              role="img"
              aria-label="Diagrama geométrico de grilla"
            >
              <rect x="0" y="0" width="120" height="120" fill="none" stroke="#0D0D0D" strokeWidth="1" />
              <line x1="0" y1="60" x2="120" y2="60" stroke="#0D0D0D" strokeWidth="1" />
              <line x1="60" y1="0" x2="60" y2="120" stroke="#0D0D0D" strokeWidth="1" />
              <circle cx="60" cy="60" r="36" fill="none" stroke="#0D0D0D" strokeWidth="1.5" />
              <rect x="54" y="54" width="12" height="12" fill="#FF3B1F" />
            </svg>
          </div>
        </div>

        <div className="col-span-12 md:col-span-9 flex flex-col gap-gutter-lg">
          <TextReveal>
            <p className="font-body text-body-lg-mobile md:text-body-lg text-on-surface text-pretty">
              La cultura merece una infraestructura que perdure más allá de las tendencias pasajeras. En ATLAS rechazamos el ruido decorativo en favor de la{' '}
              <span data-anim="highlight" className="bg-accent text-on-accent px-gutter-xs font-medium">
                claridad estructural
              </span>
              , construyendo identidades tipográficas vivas, archivos web sólidos y{' '}
              <span data-anim="highlight" className="bg-accent text-on-accent px-gutter-xs font-medium">
                lenguajes visuales cinéticos
              </span>{' '}
              que honran el rigor de la obra que representan.
            </p>
          </TextReveal>

          <div>
            <Link
              to="/estudio"
              className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-on-surface hover:text-accent border-b border-outline pb-1 transition-colors duration-state-change whitespace-nowrap"
            >
              <span>CONOCER MÁS SOBRE EL ESTUDIO</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
