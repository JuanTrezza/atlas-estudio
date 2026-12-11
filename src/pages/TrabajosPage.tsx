import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { DisciplineKey, PROJECTS } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const CATEGORY_FILTERS: { key: DisciplineKey; label: string }[] = [
  { key: 'all', label: 'TODOS' },
  { key: 'identidad', label: 'IDENTIDAD' },
  { key: 'digital', label: 'ARCHIVO DIGITAL' },
  { key: 'movimiento', label: 'MOVIMIENTO' },
  { key: 'arte', label: 'DIRECCIÓN DE ARTE' },
];

export const TrabajosPage: React.FC = () => {
  useDocumentTitle('Trabajos');
  const [filter, setFilter] = useState<DisciplineKey>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.disciplines.includes(filter));
  }, [filter]);

  const countLabel = String(filtered.length).padStart(2, '0');

  // La grilla es un scope propio: al filtrar se revierten sus animaciones, las
  // tarjetas nuevas entran escalonadas y se recalculan los ScrollTriggers.
  const gridRef = useRef<HTMLDivElement | null>(null);
  useScrollAnimations(gridRef, [filter]);

  return (
    <div>
      {/* Page Header */}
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
              (01) ARCHIVO DE TRABAJOS
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted tabular-nums">
              SELECCIÓN 2023—2026 [{countLabel} PROYECTOS]
            </span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            TRABAJOS SELECCIONADOS
          </h1>
        </div>

        {/* Filter Bar */}
        <div className="pt-gutter-lg border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-lg" role="group" aria-label="Filtrar proyectos por disciplina">
            {CATEGORY_FILTERS.map((cat) => {
              const active = filter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setFilter(cat.key)}
                  aria-pressed={active}
                  className={`min-h-[40px] font-label text-label-md uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer border-b-2 ${
                    active
                      ? 'text-on-surface border-accent'
                      : 'text-muted hover:text-on-surface border-transparent'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <span className="font-label text-label-sm uppercase text-muted tabular-nums">
            MOSTRANDO {countLabel} DE {String(PROJECTS.length).padStart(2, '0')} CASOS
          </span>
        </div>
      </section>

      {/* 2-Column Swiss Project Grid */}
      <section className="relative px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div
          ref={gridRef}
          data-anim-scope=""
          data-anim="stagger"
          className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-outline"
        >
          {filtered.map((project) => (
            <article
              key={project.id}
              data-anim-item=""
              className="group/card border-r border-b border-outline bg-surface flex flex-col justify-between p-gutter-lg gap-gutter-lg"
            >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm font-label text-label-sm uppercase text-muted">
                      <span className="text-accent-ink font-medium tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.city}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>
                  </div>

                  <Link
                    to={`/trabajos/${project.slug}`}
                    className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <AbstractPlate
                      variant={project.plateVariant}
                      label={project.plateCode}
                      year={project.year}
                      className="group-hover/card:border-accent transition-colors duration-state-change"
                    />
                  </Link>

                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-muted">
                      {project.category}
                    </span>
                    <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                      <Link
                        to={`/trabajos/${project.slug}`}
                        className="group-hover/card:text-accent transition-colors duration-state-change"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="font-body text-body-md text-muted pt-gutter-xs">
                      {project.summary}
                    </p>
                  </div>
                </div>

              <div className="pt-gutter-md border-t border-outline-subtle flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-gutter-sm">
                <span className="font-label text-label-sm uppercase text-on-surface tabular-nums">
                  {project.metrics[0]?.value}
                </span>
                <Link
                  to={`/trabajos/${project.slug}`}
                  className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  <span>VER CASO</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-1.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
