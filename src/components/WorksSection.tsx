import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DisciplineKey, PROJECTS } from '../data/studioData';
import { TextReveal } from './MotionPrimitives';
import { useScrollRefresh } from '../hooks/useScrollAnimations';

const FILTER_OPTIONS: { key: DisciplineKey; label: string }[] = [
  { key: 'all', label: 'TODOS' },
  { key: 'identidad', label: 'IDENTIDAD' },
  { key: 'digital', label: 'DIGITAL' },
  { key: 'movimiento', label: 'MOVIMIENTO' },
];

export const WorksSection: React.FC = () => {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineKey>('all');
  const navigate = useNavigate();

  const filteredProjects = useMemo(() => {
    if (activeDiscipline === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.disciplines.includes(activeDiscipline));
  }, [activeDiscipline]);

  const countLabel = String(filteredProjects.length).padStart(2, '0');

  // Filtrar cambia el alto de la tabla: recalcular los ScrollTriggers de abajo.
  useScrollRefresh([activeDiscipline]);

  return (
    <section
      id="work"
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

      <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl items-end">
        <div className="col-span-12 md:col-span-5">
          <span className="font-label text-label-md uppercase text-on-surface">
            (01) TRABAJOS SELECCIONADOS
          </span>
        </div>

        {/* Clean Unboxed Discipline Filter Controls */}
        <div className="col-span-12 md:col-span-4 flex flex-wrap items-center gap-gutter-md md:justify-center">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeDiscipline === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setActiveDiscipline(option.key)}
                className={`font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                  isActive
                    ? 'text-on-surface border-b-2 border-accent'
                    : 'text-muted hover:text-on-surface border-b-2 border-transparent'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="col-span-12 md:col-span-3 md:text-right">
          <span className="font-label text-label-md uppercase text-muted tabular-nums">
            ÍNDICE 2023—2026 [{countLabel} PROYECTOS]
          </span>
        </div>
      </div>

      {/* 6-Row Swiss Index Table */}
      <TextReveal>
        <div className="w-full border-t border-outline">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline">
                <th
                  scope="col"
                  className="py-gutter-sm pr-gutter-md font-label text-label-sm uppercase text-muted w-16 font-normal"
                >
                  N.º
                </th>
                <th
                  scope="col"
                  className="py-gutter-sm px-gutter-md font-label text-label-sm uppercase text-muted font-normal"
                >
                  PROYECTO / INSTITUCIÓN
                </th>
                <th
                  scope="col"
                  className="py-gutter-sm px-gutter-md font-label text-label-sm uppercase text-muted hidden sm:table-cell font-normal"
                >
                  CATEGORÍA
                </th>
                <th
                  scope="col"
                  className="py-gutter-sm pl-gutter-md text-right font-label text-label-sm uppercase text-muted w-24 font-normal"
                >
                  AÑO
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  tabIndex={0}
                  role="link"
                  aria-label={`Ver ficha del proyecto ${project.title}, ${project.year}`}
                  onClick={() => navigate(`/trabajos/${project.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/trabajos/${project.slug}`);
                    }
                  }}
                  className="group relative border-b border-outline hover:text-on-accent focus-visible:text-on-accent cursor-pointer"
                >
                  <td className="py-gutter-lg pr-gutter-md font-label text-label-md tabular-nums">
                    {/* Relleno acento: barre de izquierda a derecha (solo transform) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-accent origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    <span className="relative">{project.number}</span>
                  </td>
                  <td className="py-gutter-lg px-gutter-md font-display text-headline-lg-mobile md:text-headline-lg leading-display md:leading-display uppercase">
                    <span className="relative">{project.title}</span>
                  </td>
                  <td className="py-gutter-lg px-gutter-md font-label text-label-md uppercase hidden sm:table-cell">
                    <span className="relative">{project.category}</span>
                  </td>
                  <td className="py-gutter-lg pl-gutter-md text-right font-label text-label-md tabular-nums">
                    <span className="relative">{project.year}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TextReveal>

      <div className="pt-gutter-lg flex justify-end">
        <Link
          to="/trabajos"
          className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm border border-outline bg-surface text-on-surface hover:bg-accent hover:text-on-accent font-label text-label-md uppercase tracking-widest transition-colors duration-state-change max-w-full text-left whitespace-normal sm:whitespace-nowrap sm:shrink-0"
        >
          <span>VER GRILLA COMPLETA DE TRABAJOS</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};
