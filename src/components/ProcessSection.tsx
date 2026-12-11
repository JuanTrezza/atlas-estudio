import React, { useState } from 'react';
import { PROCESS_PHASES } from '../data/studioData';
import { TextReveal } from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  const [activePhase, setActivePhase] = useState<string>('FASE 01');

  return (
    <section
      id="process"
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
            (05) PROCESO
          </span>
        </div>
        <div className="col-span-12 md:col-span-6 md:text-right">
          <span className="font-label text-label-md uppercase text-muted">
            METODOLOGÍA EN TRES FASES
          </span>
        </div>
      </div>

      {/* Horizontal 3-Phase Timeline */}
      <TextReveal>
        <div className="relative pt-gutter-md">
          <div
            aria-hidden="true"
            data-anim="rule-x"
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-outline"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            {PROCESS_PHASES.map((item) => {
              const isActive = activePhase === item.phase;
              return (
                <div key={item.phase} className="relative flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setActivePhase(item.phase)}
                    className="flex items-center gap-gutter-sm bg-surface w-fit pr-gutter-md cursor-pointer"
                  >
                    <span
                      className={`w-3 h-3 border border-outline inline-block transition-colors duration-state-change ${
                        isActive ? 'bg-accent' : 'bg-primary'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-md uppercase text-on-surface tabular-nums">
                      {item.phase}
                    </span>
                  </button>

                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface">
                    {item.title}
                  </h3>

                  <p className="font-body text-body-md text-muted">{item.description}</p>

                  {isActive && (
                    <div className="pt-gutter-sm border-t border-outline-subtle flex flex-wrap gap-x-gutter-md gap-y-gutter-xs">
                      {item.outputs.map((output) => (
                        <span
                          key={output}
                          className="font-label text-[11px] tracking-[0.08em] uppercase text-on-surface"
                        >
                          + {output}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </TextReveal>
    </section>
  );
};
