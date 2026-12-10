import React from 'react';
import { Link } from 'react-router-dom';

export type FooterChannel = 'instagram' | 'arena' | 'github' | 'legal';

interface FooterProps {
  onOpenChannel: (channel: FooterChannel) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenChannel }) => {
  return (
    <footer className="relative z-10 px-gutter-md md:px-page-margin py-gutter-xl bg-surface text-on-surface">
      <div className="grid grid-cols-12 gap-gutter-md items-center pb-gutter-lg border-b border-outline-subtle mb-gutter-lg">
        <div className="col-span-12 md:col-span-6 flex flex-wrap items-center gap-gutter-lg">
          <Link
            to="/"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            INICIO
          </Link>
          <Link
            to="/trabajos"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            TRABAJOS
          </Link>
          <Link
            to="/estudio"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            ESTUDIO
          </Link>
          <Link
            to="/servicios"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            SERVICIOS
          </Link>
          <Link
            to="/journal"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            JOURNAL
          </Link>
          <Link
            to="/contacto"
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
          >
            CONTACTO
          </Link>
        </div>

        <div className="col-span-12 md:col-span-6 md:text-right">
          <span className="font-label text-label-sm uppercase text-muted">
            ESTUDIO PALERMO & SAN TELMO — BUENOS AIRES
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-gutter-md items-center">
        <div className="col-span-12 md:col-span-4 flex flex-wrap items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onOpenChannel('instagram')}
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            INSTAGRAM
          </button>
          <button
            type="button"
            onClick={() => onOpenChannel('arena')}
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            ARE.NA
          </button>
          <button
            type="button"
            onClick={() => onOpenChannel('github')}
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            GITHUB
          </button>
          <button
            type="button"
            onClick={() => onOpenChannel('legal')}
            className="font-label text-label-sm uppercase text-on-surface hover:text-accent transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            AVISO LEGAL
          </button>
        </div>

        <div className="col-span-12 md:col-span-4 md:text-center">
          <span className="font-label text-label-sm uppercase text-muted tabular-nums">
            34.6037° S, 58.3816° O — BUENOS AIRES, ARGENTINA
          </span>
        </div>

        <div className="col-span-12 md:col-span-4 md:text-right">
          <span className="font-label text-label-sm uppercase text-muted">
            © 2026 ESTUDIO ATLAS
          </span>
        </div>
      </div>

      <p className="mt-gutter-lg pt-gutter-md border-t border-outline-subtle font-label text-[11px] leading-snug text-muted">
        Proyecto de portfolio — estudio ficticio. Los casos, nombres y datos son de ejemplo.
      </p>
    </footer>
  );
};
