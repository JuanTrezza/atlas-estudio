import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { MetricsSection } from '../components/MetricsSection';
import { AWARDS, STUDIO_LOCATIONS, TEAM_MEMBERS } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export const EstudioPage: React.FC = () => {
  useDocumentTitle('Estudio');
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
              (01) EL ESTUDIO
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              BUENOS AIRES — FUNDADO EN 2019
            </span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            <span className="block">ARQUITECTURA</span>
            <span className="block">TIPOGRÁFICA DESDE</span>
            <span className="block">BUENOS AIRES</span>
          </h1>
        </div>

        <div className="grid grid-cols-12 gap-gutter-lg pt-gutter-lg border-t border-outline items-start">
          <div className="col-span-12 lg:col-span-7">
            <p data-anim="fade" className="font-body text-body-lg-mobile md:text-[32px] md:leading-[1.25] text-on-surface">
              ATLAS nació en 2019 en Buenos Aires como un estudio independiente dedicado a construir sistemas visuales duraderos para museos, editoriales de arte, bienales y estudios de arquitectura.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-muted leading-[1.65]">
              Creemos en el cruce entre la tradición tipográfica suiza, la cultura editorial rioplatense y la ingeniería web contemporánea. Trabajamos en equipos reducidos y directos con curadores, directores de sala y editores sin capas intermedias.
            </p>
            <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
              <Link
                to="/trabajos"
                className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
              >
                <span>VER TRABAJOS</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm bg-surface text-on-surface border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
              >
                <span>ESCRIBIR AL ESTUDIO</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Band */}
      <MetricsSection />

      {/* Leadership & Team */}
      <section className="relative px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface">
              (02) DIRECCIÓN Y EQUIPO
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              CUATRO SOCIOS Y DIRECTORES DE ÁREA
            </span>
          </div>
        </div>

        <div
          data-anim="stagger"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-outline"
        >
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.code}
                data-anim-item=""
                className="border-r border-b border-outline bg-surface p-gutter-lg flex flex-col justify-between gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between font-label text-label-sm uppercase text-muted">
                    <span className="text-accent-ink font-medium">{member.code}</span>
                    <span className="tabular-nums">{member.since}</span>
                  </div>

                  <AbstractPlate variant={member.plateVariant} />

                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-headline-md uppercase text-on-surface">
                      {member.name}
                    </h2>
                    <span className="font-label text-[11px] tracking-[0.08em] uppercase text-muted">
                      {member.role}
                    </span>
                    <p className="font-body text-[15px] leading-[1.55] text-muted pt-gutter-xs">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="pt-gutter-sm border-t border-outline-subtle">
                  <span className="font-label text-[11px] tracking-[0.08em] uppercase text-on-surface">
                    {member.studio}
                  </span>
                </div>
              </article>
            ))}
        </div>
      </section>

      {/* Studio Locations */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface">
              (03) SEDES EN BUENOS AIRES
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted tabular-nums">
              34.6037° S, 58.3816° O
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-outline">
          {STUDIO_LOCATIONS.map((loc) => (
            <div
              key={loc.name}
              className="border-r border-b border-outline p-gutter-xl bg-surface flex flex-col gap-gutter-md"
            >
              <span className="font-label text-label-sm uppercase text-accent-ink font-medium">
                {loc.focus}
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                {loc.name}
              </h2>
              <div className="flex flex-col gap-gutter-xs font-label text-label-md uppercase text-muted">
                <span className="text-on-surface">{loc.address}</span>
                <span>{loc.postal}</span>
                <span>{loc.hours}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards Ledger */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface">
              (04) RECONOCIMIENTOS Y PREMIOS
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              ARCHIVO HISTÓRICO 2022—2026
            </span>
          </div>
        </div>

        <div data-anim="fade" className="border-t border-outline">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline">
                <th scope="col" className="py-gutter-sm pr-gutter-md font-label text-label-sm uppercase text-muted w-24 font-normal">
                  AÑO
                </th>
                <th scope="col" className="py-gutter-sm px-gutter-md font-label text-label-sm uppercase text-muted font-normal">
                  DISTINCIÓN
                </th>
                <th scope="col" className="py-gutter-sm px-gutter-md font-label text-label-sm uppercase text-muted hidden sm:table-cell font-normal">
                  PROYECTO
                </th>
                <th scope="col" className="py-gutter-sm pl-gutter-md text-right font-label text-label-sm uppercase text-muted font-normal">
                  SEDE
                </th>
              </tr>
            </thead>
            <tbody>
              {AWARDS.map((award) => (
                <tr key={`${award.year}-${award.title}`} className="border-b border-outline-subtle">
                  <td className="py-gutter-md pr-gutter-md font-label text-label-md tabular-nums text-accent-ink font-medium">
                    {award.year}
                  </td>
                  <td className="py-gutter-md px-gutter-md font-headline text-[18px] uppercase text-on-surface">
                    {award.title}
                  </td>
                  <td className="py-gutter-md px-gutter-md font-label text-label-md uppercase text-muted hidden sm:table-cell">
                    {award.project}
                  </td>
                  <td className="py-gutter-md pl-gutter-md text-right font-label text-label-md uppercase text-muted">
                    {award.city}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
