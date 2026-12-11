import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/studioData';
import { TextReveal } from './MotionPrimitives';

export const ServicesSection: React.FC = () => {
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
  const navigate = useNavigate();

  const selectedService: ServiceItem | undefined = SERVICES.find(
    (s) => s.number === selectedNumber
  );

  const handleCardClick = (serviceNumber: string) => {
    setSelectedNumber((prev) => (prev === serviceNumber ? null : serviceNumber));
  };

  return (
    <section
      id="services"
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

      <div className="grid grid-cols-12 gap-gutter-md mb-gutter-xl">
        <div className="col-span-12 md:col-span-6">
          <span className="font-label text-label-md uppercase text-on-surface">
            (03) SERVICIOS
          </span>
        </div>
        <div className="col-span-12 md:col-span-6 md:text-right">
          <span className="font-label text-label-md uppercase text-muted">
            CAPACIDADES PRINCIPALES
          </span>
        </div>
      </div>

      {/* 4-Cell Grid */}
      <TextReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-outline">
          {SERVICES.map((service) => {
            const isSelected = selectedNumber === service.number;
            const showAccentSquare = isSelected || (selectedNumber === null && service.highlightDot);

            return (
              <button
                key={service.number}
                type="button"
                onClick={() => handleCardClick(service.number)}
                aria-expanded={isSelected}
                className={`text-left border-r border-b border-outline p-gutter-lg flex flex-col justify-between gap-gutter-xl transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-surface-inverted text-on-surface-inverted'
                    : 'bg-surface text-on-surface hover:bg-near-black/5'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-label text-label-md uppercase tabular-nums">
                    {service.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 inline-block ${
                      showAccentSquare
                        ? 'bg-accent'
                        : isSelected
                        ? 'bg-on-surface-inverted'
                        : 'bg-outline'
                    }`}
                  />
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md uppercase">
                    {service.title}
                  </h2>
                  <p
                    className={`font-body text-body-md ${
                      isSelected ? 'text-muted-inverted' : 'text-muted'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </TextReveal>

      {/* Interactive Specification Drawer */}
      {selectedService && (
        <div className="border-x border-b border-outline bg-surface p-gutter-lg grid grid-cols-12 gap-gutter-lg items-center">
          <div className="col-span-12 md:col-span-8 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-muted">
              ENTREGABLES DE {selectedService.title} · PLAZO ESTIMADO: {selectedService.timeline}
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md font-body text-[15px] text-on-surface">
              {selectedService.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
                  <span aria-hidden="true" className="text-accent-ink font-label text-label-sm mt-1">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-wrap md:justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                navigate('/contacto', {
                  state: { prefillService: selectedService.title },
                })
              }
              className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm bg-primary text-on-primary border border-outline font-label text-label-md uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>CONSULTAR ALCANCE</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <div className="pt-gutter-lg flex justify-end">
        <Link
          to="/servicios"
          className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-on-surface hover:text-accent border-b border-outline pb-1 transition-colors duration-state-change max-w-full text-left whitespace-normal sm:whitespace-nowrap"
        >
          <span>VER DETALLE DE SERVICIOS Y MODALIDADES</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};
