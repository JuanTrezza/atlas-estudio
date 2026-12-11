import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { TextReveal } from '../components/MotionPrimitives';
import { PROJECTS } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : undefined;

  useDocumentTitle(project ? project.title : 'Proyecto no encontrado');

  if (!project) {
    return (
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-accent-ink">
            PROYECTO NO ENCONTRADO
          </span>
          <h1 data-anim="lines" className="atlas-display-lg uppercase text-on-surface">
            FICHA INEXISTENTE EN EL ARCHIVO
          </h1>
          <p className="font-body text-body-md text-muted">
            El proyecto solicitado no figura en el índice actual o cambió de identificador.
          </p>
          <div>
            <Link
              to="/trabajos"
              className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-md bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>VOLVER A TRABAJOS</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div>
      {/* Header & Breadcrumb */}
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

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-lg border-b border-outline">
          <Link
            to="/trabajos"
            className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>VOLVER A TRABAJOS</span>
          </Link>

          <div className="flex items-center gap-gutter-sm font-label text-label-md uppercase text-muted tabular-nums">
            <span className="text-accent-ink font-medium">PROYECTO {project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.city}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg">
          <span className="block font-label text-label-md uppercase text-muted mb-gutter-sm">
            {project.category}
          </span>
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">{project.title}</h1>
        </div>

        <p data-anim="fade" className="font-body text-body-lg-mobile md:text-[28px] md:leading-[1.3] text-on-surface max-w-4xl">
          {project.summary}
        </p>
      </section>

      {/* Primary Visual Plate */}
      <section className="px-gutter-md md:px-page-margin py-gutter-xl border-b border-outline">
        <AbstractPlate
          variant={project.plateVariant}
          label={`${project.plateCode} — ${project.title}`}
          year={project.year}
        />
      </section>

      {/* Metrics Band */}
      <section className="bg-surface-inverted text-on-surface-inverted px-gutter-md md:px-page-margin py-gutter-xl border-b border-outline">
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-muted-inverted">
          {project.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-gutter-lg ${
                idx < 2 ? 'md:border-r border-muted-inverted md:pr-gutter-lg' : ''
              } ${idx > 0 ? 'md:pl-gutter-lg' : ''} border-b md:border-b-0 border-muted-inverted flex flex-col gap-gutter-xs`}
            >
              <span className="font-display text-display-md-mobile md:text-display-md uppercase text-accent tabular-nums">
                {metric.value}
              </span>
              <span className="font-label text-label-md uppercase text-muted-inverted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge, Solution & Deliverables */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <TextReveal>
          <div className="grid grid-cols-12 gap-x-0 gap-y-gutter-xl md:gap-x-gutter-xl">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-accent-ink">
                  (01) DESAFÍO CURATORIAL
                </span>
                <p className="font-body text-body-md text-on-surface leading-[1.7]">
                  {project.challenge}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-lg border-t border-outline-subtle">
                <span className="font-label text-label-md uppercase text-on-surface">
                  (02) SISTEMA IMPLEMENTADO
                </span>
                <p className="font-body text-body-md text-muted leading-[1.7]">
                  {project.solution}
                </p>
              </div>

              {/* Secondary Abstract Studies */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md">
                <AbstractPlate
                  variant={(project.plateVariant + 4) % 12}
                  label="ESTUDIO DE RETÍCULA"
                  year={project.year}
                />
                <AbstractPlate
                  variant={(project.plateVariant + 7) % 12}
                  label="ESCALA CROMÁTICA"
                  year={project.year}
                />
              </div>
            </div>

            <aside className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="border border-outline p-gutter-lg bg-surface flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-on-surface">
                  ENTREGABLES DEL PROYECTO
                </span>
                <ul className="flex flex-col gap-gutter-sm border-t border-outline-subtle pt-gutter-md">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
                    >
                      <span aria-hidden="true" className="text-accent-ink font-label text-label-sm mt-1">
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-outline p-gutter-lg bg-surface flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-on-surface">
                  CRÉDITOS Y EQUIPO
                </span>
                <div className="flex flex-col divide-y divide-outline-subtle border-t border-outline-subtle">
                  {project.credits.map((credit) => (
                    <div
                      key={credit.role}
                      className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                    >
                      <span className="font-label text-label-sm uppercase text-muted">
                        {credit.role}
                      </span>
                      <span className="font-body text-body-md text-on-surface">
                        {credit.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate('/contacto', {
                    state: {
                      prefillSummary: `Consulta inspirada en el proyecto ${project.title} (${project.category}): queremos evaluar un sistema visual similar para nuestra institución.`,
                    },
                  })
                }
                className="w-full min-h-[48px] px-gutter-lg py-gutter-md bg-primary text-on-primary border border-outline font-label text-label-lg uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
              >
                CONSULTAR POR UN ENCARGO SIMILAR
              </button>
            </aside>
          </div>
        </TextReveal>
      </section>

      {/* Previous / Next Project Navigation */}
      <section className="px-gutter-md md:px-page-margin border-b border-outline">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <Link
            to={`/trabajos/${prevProject.slug}`}
            className="py-gutter-xl md:pr-gutter-lg border-b md:border-b-0 md:border-r border-outline flex flex-col gap-gutter-xs group hover:text-accent transition-colors duration-state-change"
          >
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-muted group-hover:text-accent">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
              <span>PROYECTO ANTERIOR</span>
            </span>
            <span className="font-display text-headline-lg leading-display uppercase">
              {prevProject.number} — {prevProject.title}
            </span>
          </Link>

          <Link
            to={`/trabajos/${nextProject.slug}`}
            className="py-gutter-xl md:pl-gutter-lg flex flex-col items-start md:items-end gap-gutter-xs group hover:text-accent transition-colors duration-state-change"
          >
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-muted group-hover:text-accent">
              <span>PROYECTO SIGUIENTE</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <span className="font-display text-headline-lg leading-display uppercase md:text-right">
              {nextProject.number} — {nextProject.title}
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};
