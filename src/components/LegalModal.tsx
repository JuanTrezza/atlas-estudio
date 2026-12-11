import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FooterChannel } from './Footer';
import { lockScroll } from '../lib/scroll';

interface LegalModalProps {
  channel: FooterChannel | null;
  onClose: () => void;
}

const CHANNEL_CONTENT: Record<
  FooterChannel,
  { kicker: string; title: string; body: string[]; meta: string }
> = {
  instagram: {
    kicker: 'CANAL EDITORIAL / @ATLAS_ESTUDIO (EJEMPLO)',
    title: 'ARCHIVO VISUAL EN INSTAGRAM',
    body: [
      'Publicamos pruebas de imprenta, estudios tipográficos semanales, despliegues de señalética en sala y registros de proceso desde nuestros estudios en Palermo y San Telmo.',
      'Usuario de ejemplo: @atlas_estudio (ejemplo) — Actualizaciones quincenales de proyectos en curso y colofones de producción.',
    ],
    meta: 'INSTAGRAM — @ATLAS_ESTUDIO (EJEMPLO)',
  },
  arena: {
    kicker: 'INVESTIGACIÓN / @ATLAS_ESTUDIO (EJEMPLO)',
    title: 'CUADERNOS DE REFERENCIA EN ARE.NA',
    body: [
      'Índice abierto de arquitectura modular, tipografía suiza latinoamericana, sistemas de archivo museográfico e interfaces de baja latencia.',
      'Actualmente mantenemos 18 bloques temáticos curados para equipos editoriales e instituciones culturales.',
    ],
    meta: 'ARE.NA — @ATLAS_ESTUDIO (EJEMPLO)',
  },
  github: {
    kicker: 'CÓDIGO ABIERTO / @ATLAS_ESTUDIO (EJEMPLO)',
    title: 'SISTEMAS Y HERRAMIENTAS WEB',
    body: [
      'Repositorios de utilidades tipográficas, lectores de catálogos razonados estáticos y módulos de tipografía cinética en WebGL y Canvas.',
      'Todo nuestro software cultural se entrega documentado y libre de dependencias opacas para equipos curatoriales.',
    ],
    meta: 'GITHUB — @ATLAS_ESTUDIO (EJEMPLO)',
  },
  legal: {
    kicker: 'DOCUMENTACIÓN INSTITUCIONAL',
    title: 'AVISO LEGAL Y PROPIEDAD INTELECTUAL',
    body: [
      'ESTUDIO ATLAS S.R.L. — Honduras 4882, Palermo / Defensa 742, San Telmo, Ciudad Autónoma de Buenos Aires, República Argentina.',
      'Todos los sistemas visuales, especímenes tipográficos, fotografías de archivo y textos curatoriales presentados en este índice pertenecen a Estudio ATLAS o a las instituciones culturales comitentes correspondientes.',
    ],
    meta: 'REGISTRO BUENOS AIRES — 2019 / 2026',
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ channel, onClose }) => {
  useEffect(() => {
    if (!channel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const unlockScroll = lockScroll();
    return () => {
      window.removeEventListener('keydown', handleKey);
      unlockScroll();
    };
  }, [channel, onClose]);

  if (!channel) return null;

  const content = CHANNEL_CONTENT[channel];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="footer-modal-title"
      data-lenis-prevent=""
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-inverted/80 p-gutter-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-surface text-on-surface border border-outline p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-gutter-md border-b border-outline">
          <span className="font-label text-[12px] tracking-[0.1em] uppercase text-accent-ink font-medium">
            {content.kicker}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] border border-outline bg-surface text-on-surface hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-gutter-lg flex flex-col gap-gutter-md">
          <h2
            id="footer-modal-title"
            className="font-headline text-[24px] leading-[1.15] font-bold uppercase text-on-surface"
          >
            {content.title}
          </h2>
          {content.body.map((paragraph) => (
            <p key={paragraph} className="font-body text-[15px] leading-[1.6] text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="pt-gutter-md border-t border-outline flex items-center justify-between">
          <span className="font-label text-[12px] tracking-[0.1em] uppercase text-muted">
            {content.meta}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-gutter-md bg-primary text-on-primary font-label text-[12px] tracking-[0.1em] uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
          >
            ENTENDIDO
          </button>
        </div>
      </div>
    </div>
  );
};
