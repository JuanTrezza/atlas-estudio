import React from 'react';
import { METRICS } from '../data/studioData';
import { AnimatedCounter } from './MotionPrimitives';

export const MetricsSection: React.FC = () => {
  return (
    <section className="relative bg-surface-inverted text-on-surface-inverted px-gutter-md md:px-page-margin py-gutter-xl border-b border-outline">
      <span
        aria-hidden="true"
        className="absolute top-3 left-4 md:left-6 font-label text-label-sm text-on-surface-inverted select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute top-3 right-4 md:right-6 font-label text-label-sm text-on-surface-inverted select-none"
      >
        +
      </span>

      <div className="grid grid-cols-12 gap-gutter-md mb-gutter-lg">
        <div className="col-span-12 md:col-span-6">
          <span className="font-label text-label-md uppercase text-on-surface-inverted">
            (04) MÉTRICAS DEL ESTUDIO
          </span>
        </div>
        <div className="col-span-12 md:col-span-6 md:text-right">
          <span className="font-label text-label-md uppercase text-muted-inverted">
            PRODUCCIÓN VERIFICADA 2019—2026
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-muted-inverted">
        {METRICS.map((metric, index) => {
          const borderClasses =
            index === 0
              ? 'py-gutter-lg pr-gutter-lg border-b lg:border-b-0 lg:border-r border-muted-inverted'
              : index === 1
              ? 'py-gutter-lg px-0 sm:pl-gutter-lg lg:px-gutter-lg border-b lg:border-b-0 lg:border-r border-muted-inverted'
              : index === 2
              ? 'py-gutter-lg px-0 lg:px-gutter-lg border-b sm:border-b-0 lg:border-r border-muted-inverted'
              : 'py-gutter-lg pl-0 sm:pl-gutter-lg lg:pl-gutter-lg';

          return (
            <div key={metric.label} className={`${borderClasses} flex flex-col gap-gutter-sm`}>
              <AnimatedCounter
                target={metric.target}
                suffix={metric.suffix}
                padZero={metric.padZero}
                className={`atlas-display-stat tabular-nums ${
                  metric.accent ? 'text-accent' : 'text-on-surface-inverted'
                }`}
              />
              <span className="font-label text-label-md uppercase text-muted-inverted">
                {metric.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
