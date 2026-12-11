import React, { useState } from 'react';
import { ARCHIVE_PLATES } from '../data/studioData';
import { AbstractPlate } from './AbstractPlate';

export const HeroSection: React.FC = () => {
  const [plateIndex, setPlateIndex] = useState(0);
  const currentPlate = ARCHIVE_PLATES[plateIndex];

  const cyclePlate = () => {
    setPlateIndex((prev) => (prev + 1) % ARCHIVE_PLATES.length);
  };

  return (
    <section className="relative border-b border-outline">
      {/* Registration Marks */}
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

      <div className="px-gutter-md md:px-page-margin pt-gutter-xl pb-gutter-xl">
        {/* Top Metadata Band */}
        <div className="grid grid-cols-12 gap-gutter-md pb-gutter-lg border-b border-outline">
          <div className="col-span-12 sm:col-span-6 md:col-span-4">
            <span className="font-label text-label-md uppercase text-on-surface">
              ESTUDIO CREATIVO INDEPENDIENTE
            </span>
          </div>
          <div className="col-span-6 md:col-span-4 md:text-center">
            <span className="font-label text-label-md uppercase text-muted">
              BUENOS AIRES — EST. 2019
            </span>
          </div>
          <div className="col-span-6 md:col-span-4 text-right">
            <span className="font-label text-label-md uppercase text-muted tabular-nums">
              34.6037° S, 58.3816° O
            </span>
          </div>
        </div>

        {/* Giant 3-Line Display Headline */}
        <div className="pt-gutter-xl pb-gutter-xl">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            <span className="block">IDENTIDADES,</span>
            <span className="block">SITIOS WEB Y</span>
            <span className="block">MOVIMIENTO CULTURAL</span>
          </h1>
        </div>

        {/* Subcopy + Swiss Geometric Poster Plate */}
        <div className="grid grid-cols-12 gap-gutter-lg items-center pt-gutter-lg border-t border-outline">
          <div className="col-span-12 md:col-span-6 flex flex-col gap-gutter-md">
            <p data-anim="fade" className="font-label text-label-lg uppercase text-on-surface max-w-xl leading-[1.35]">
              DISEÑAMOS SISTEMAS VISUALES RIGUROSOS PARA MUSEOS, EDITORIALES, BIENALES Y ESTUDIOS DE ARQUITECTURA.
            </p>
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
              <span className="font-label text-label-sm uppercase text-muted">
                DISCIPLINAS: IDENTIDAD / DIGITAL / MOVIMIENTO
              </span>
              <span className="font-label text-label-sm uppercase text-muted">
                ESTADO: ACEPTANDO ENCARGOS Q1/Q2
              </span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6">
            <button
              type="button"
              onClick={cyclePlate}
              aria-label={`${currentPlate.code} ${currentPlate.year} — alternar lámina geométrica`}
              className="group w-full text-left cursor-pointer transition-opacity duration-state-change"
            >
              <AbstractPlate
                variant={plateIndex === 0 ? 0 : plateIndex === 1 ? 1 : 3}
                aspect="hero"
                label={currentPlate.code}
                year={currentPlate.year}
                className="group-hover:border-accent transition-colors duration-state-change"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Vermilion Marquee */}
      <div className="w-full bg-accent text-on-accent border-t border-outline overflow-hidden py-gutter-sm">
        <div data-anim="marquee" className="atlas-marquee-track">
          <div className="flex items-center gap-gutter-xl pr-gutter-xl whitespace-nowrap">
            <span className="font-label text-label-lg uppercase font-medium">
              ESTUDIO ATLAS — IDENTIDADES DE MARCA
            </span>
            <span aria-hidden="true" className="font-label text-label-lg">
              +
            </span>
            <span className="font-label text-label-lg uppercase font-medium">
              SITIOS WEB Y ARCHIVOS CULTURALES
            </span>
            <span aria-hidden="true" className="font-label text-label-lg">
              +
            </span>
            <span className="font-label text-label-lg uppercase font-medium">
              MOVIMIENTO CINÉTICO Y EXHIBICIONES
            </span>
            <span aria-hidden="true" className="font-label text-label-lg">
              +
            </span>
            <span className="font-label text-label-lg uppercase font-medium">
              SISTEMAS EDITORIALES SUIZOS
            </span>
            <span aria-hidden="true" className="font-label text-label-lg">
              +
            </span>
          </div>
          <div className="flex items-center gap-gutter-xl pr-gutter-xl whitespace-nowrap" aria-hidden="true">
            <span className="font-label text-label-lg uppercase font-medium">
              ESTUDIO ATLAS — IDENTIDADES DE MARCA
            </span>
            <span className="font-label text-label-lg">+</span>
            <span className="font-label text-label-lg uppercase font-medium">
              SITIOS WEB Y ARCHIVOS CULTURALES
            </span>
            <span className="font-label text-label-lg">+</span>
            <span className="font-label text-label-lg uppercase font-medium">
              MOVIMIENTO CINÉTICO Y EXHIBICIONES
            </span>
            <span className="font-label text-label-lg">+</span>
            <span className="font-label text-label-lg uppercase font-medium">
              SISTEMAS EDITORIALES SUIZOS
            </span>
            <span className="font-label text-label-lg">+</span>
          </div>
        </div>
      </div>
    </section>
  );
};
