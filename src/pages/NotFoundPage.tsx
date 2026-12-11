import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Página no encontrada');
  return (
    <section className="relative px-gutter-md md:px-page-margin py-section border-b border-outline">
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

      <div className="grid grid-cols-12 gap-gutter-md pb-gutter-lg border-b border-outline mb-gutter-xl">
        <div className="col-span-6">
          <span className="font-label text-label-md uppercase text-accent-ink font-medium">
            ERROR 404
          </span>
        </div>
        <div className="col-span-6 text-right">
          <span className="font-label text-label-md uppercase text-muted">
            REGISTRO FUERA DE GRILLA
          </span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-0 gap-y-gutter-xl md:gap-x-gutter-xl items-center">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            <span className="block">PÁGINA NO</span>
            <span className="block">ENCONTRADA</span>
          </h1>

          <p className="font-body text-body-lg-mobile md:text-[26px] md:leading-[1.35] text-muted max-w-xl">
            La dirección solicitada no figura en el archivo de ATLAS o fue trasladada a otra sección del catálogo.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-md bg-primary text-on-primary border border-outline font-label text-label-md uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>VOLVER AL INICIO</span>
            </Link>

            <Link
              to="/trabajos"
              className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-md bg-surface text-on-surface border border-outline font-label text-label-md uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>EXPLORAR TRABAJOS</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <AbstractPlate
            variant={11}
            label="FIG. 404 — RUTA FUERA DE SISTEMA"
            year="ATLAS ARCHIVO"
          />
        </div>
      </div>
    </section>
  );
};
