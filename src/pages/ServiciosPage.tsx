import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TextReveal } from '../components/MotionPrimitives';
import { ProcessSection } from '../components/ProcessSection';
import { ENGAGEMENT_MODELS, SERVICES } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export const ServiciosPage: React.FC = () => {
  useDocumentTitle('Servicios');
  const navigate = useNavigate();

  const handleRequestScope = (title: string) => {
    navigate('/contacto', {
      state: {
        prefillSummary: `Consulta de alcance sobre ${title}: necesitamos conocer disponibilidad y propuesta económica para nuestro proyecto.`,
      },
    });
  };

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
              (01) CAPACIDADES Y ALCANCE
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted">
              CUATRO DISCIPLINAS INTEGRADAS
            </span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">
            SERVICIOS DEL ESTUDIO
          </h1>
        </div>

        <p className="font-body text-body-lg-mobile md:text-[28px] md:leading-[1.3] text-on-surface max-w-4xl">
          Diseñamos identidades, archivos web y piezas cinéticas pensadas para que museos, editoriales e instituciones culturales operen con autonomía a largo plazo.
        </p>
      </section>

      {/* Detailed Services Grid */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-outline">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="border-r border-b border-outline bg-surface p-gutter-xl flex flex-col justify-between gap-gutter-xl"
            >
              <TextReveal>
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between border-b border-outline-subtle pb-gutter-md">
                    <div className="flex items-center gap-gutter-sm">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 inline-block ${
                          service.highlightDot ? 'bg-accent' : 'bg-outline'
                        }`}
                      />
                      <span className="font-label text-label-md uppercase text-on-surface tabular-nums">
                        DISCIPLINA {service.number}
                      </span>
                    </div>
                    <span className="font-label text-label-sm uppercase text-muted tabular-nums">
                      PLAZO: {service.timeline}
                    </span>
                  </div>

                  <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                    {service.title}
                  </h2>

                  <p className="font-body text-body-md text-muted leading-[1.65]">
                    {service.description}
                  </p>

                  <div className="pt-gutter-sm">
                    <span className="block font-label text-label-sm uppercase text-on-surface mb-gutter-sm">
                      ENTREGABLES PRINCIPALES
                    </span>
                    <ul className="flex flex-col gap-gutter-xs">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-gutter-sm font-body text-[15px] text-on-surface"
                        >
                          <span aria-hidden="true" className="text-accent-ink font-label text-label-sm">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TextReveal>

              <div className="pt-gutter-md border-t border-outline-subtle flex justify-end">
                <button
                  type="button"
                  onClick={() => handleRequestScope(service.title)}
                  className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-md py-gutter-sm bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change cursor-pointer"
                >
                  <span>SOLICITAR PROPUESTA</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-surface-inverted text-on-surface-inverted px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
          <div className="col-span-12 md:col-span-6">
            <span className="font-label text-label-md uppercase text-on-surface-inverted">
              (02) MODALIDADES DE CONTRATACIÓN
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted-inverted">
              FORMATOS DE COLABORACIÓN
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-muted-inverted">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.code}
              className="border-r border-b border-muted-inverted p-gutter-lg flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between font-label text-label-sm uppercase">
                  <span className="text-accent">{model.code}</span>
                  <span className="text-muted-inverted tabular-nums">{model.duration}</span>
                </div>
                <h3 className="font-headline text-headline-md uppercase text-on-surface-inverted">
                  {model.title}
                </h3>
                <p className="font-body text-body-md text-muted-inverted leading-[1.6]">
                  {model.description}
                </p>
              </div>
              <div className="pt-gutter-md border-t border-muted-inverted/40">
                <span className="font-label text-[11px] tracking-[0.08em] uppercase text-on-surface-inverted">
                  IDEAL PARA: {model.idealFor}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <ProcessSection />
    </div>
  );
};
