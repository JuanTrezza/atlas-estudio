import React from 'react';
import { useLocation } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { STUDIO_LOCATIONS } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

interface ContactLocationState {
  prefillService?: string;
  prefillSummary?: string;
}

export const ContactoPage: React.FC = () => {
  useDocumentTitle('Contacto');
  const location = useLocation();
  const state = (location.state as ContactLocationState | null) || null;

  const initialSummary =
    state?.prefillSummary ||
    (state?.prefillService
      ? `Consulta sobre ${state.prefillService}: requerimos propuesta de alcance y cronograma para nuestro proyecto.`
      : '');

  return (
    <div>
      {/* Header */}
      <section className="relative px-gutter-md md:px-page-margin pt-gutter-xl pb-gutter-xl border-b border-outline">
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

        <div className="grid grid-cols-12 gap-gutter-md pb-gutter-lg border-b border-outline">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface">
              (01) CONTACTO DIRECTO
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              ESTADO: ACEPTANDO ENCARGOS Q1/Q2 2026
            </span>
          </div>
        </div>

        <div className="pt-gutter-xl">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            NUEVOS ENCARGOS
          </h1>
        </div>
      </section>

      {/* Validated Form Section */}
      <ContactSection
        prefillSummary={initialSummary}
        sectionLabel="(02) FORMULARIO DE CONSULTA"
      />

      {/* Studio Locations Detail */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface">
              (03) VISITAS Y REUNIONES PRESENCIALES
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              BUENOS AIRES, ARGENTINA
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-outline">
          {STUDIO_LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="border-r border-b border-outline p-gutter-xl bg-surface flex flex-col gap-gutter-sm"
            >
              <span className="font-label text-label-sm uppercase text-accent-ink font-medium">
                {loc.focus}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
                {loc.name}
              </h2>
              <span className="font-label text-label-md uppercase text-on-surface">
                {loc.address}
              </span>
              <span className="font-label text-label-sm uppercase text-muted">
                {loc.postal} · {loc.hours}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
