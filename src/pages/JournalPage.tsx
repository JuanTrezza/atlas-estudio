import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { TextReveal } from '../components/MotionPrimitives';
import { useScrollAnimations } from '../hooks/useScrollAnimations';
import { JOURNAL_ARTICLES, JournalCategory } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const JOURNAL_FILTERS: { key: JournalCategory; label: string }[] = [
  { key: 'all', label: 'TODOS' },
  { key: 'TIPOGRAFÍA', label: 'TIPOGRAFÍA' },
  { key: 'ARCHIVOS', label: 'ARCHIVOS' },
  { key: 'MOVIMIENTO', label: 'MOVIMIENTO' },
  { key: 'EXHIBICIONES', label: 'EXHIBICIONES' },
];

export const JournalPage: React.FC = () => {
  useDocumentTitle('Journal');
  const [category, setCategory] = useState<JournalCategory>('all');

  const articles = useMemo(() => {
    if (category === 'all') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === category);
  }, [category]);

  const featured = articles[0];
  const rest = articles.slice(1);

  const resultsRef = useRef<HTMLDivElement | null>(null);
  useScrollAnimations(resultsRef, [category]);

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
              (01) CUADERNOS DE INVESTIGACIÓN
            </span>
          </div>
          <div className="col-span-12 md:col-span-6 md:text-right">
            <span className="font-label text-label-md uppercase text-muted tabular-nums">
              {String(articles.length).padStart(2, '0')} ENSAYOS PUBLICADOS
            </span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg">
          <h1 data-anim="lines" className="atlas-display-xl uppercase text-on-surface">JOURNAL</h1>
        </div>

        <div className="pt-gutter-lg border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-lg" role="group" aria-label="Filtrar ensayos por categoría">
            {JOURNAL_FILTERS.map((item) => {
              const active = category === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setCategory(item.key)}
                  aria-pressed={active}
                  className={`min-h-[40px] font-label text-label-md uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer border-b-2 ${
                    active
                      ? 'text-on-surface border-accent'
                      : 'text-muted hover:text-on-surface border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="font-label text-label-sm uppercase text-muted">
            REFLEXIONES SOBRE DISEÑO, ARCHIVO Y CULTURA
          </span>
        </div>
      </section>

      {/* Resultados filtrables: scope propio que se rearma al cambiar la categoría */}
      <div ref={resultsRef} data-anim-scope="">
      {/* Featured Article */}
      {featured && (
        <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
          <TextReveal>
            <div className="grid grid-cols-12 gap-x-0 gap-y-gutter-xl md:gap-x-gutter-xl items-center">
              <div className="col-span-12 lg:col-span-6">
                <Link to={`/journal/${featured.slug}`} className="group block">
                  <AbstractPlate
                    variant={featured.plateVariant}
                    label={`${featured.issue} — ${featured.category}`}
                    year={featured.date}
                    className="group-hover:border-accent transition-colors duration-state-change"
                  />
                </Link>
              </div>

              <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm uppercase text-muted">
                  <span className="text-accent-ink font-medium">{featured.issue}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  <Link
                    to={`/journal/${featured.slug}`}
                    className="hover:text-accent transition-colors duration-state-change"
                  >
                    {featured.title}
                  </Link>
                </h2>

                <p className="font-body text-body-md text-muted leading-[1.65]">
                  {featured.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-subtle">
                  <span className="font-label text-label-sm uppercase text-on-surface">
                    POR {featured.author} · {featured.date}
                  </span>
                  <Link
                    to={`/journal/${featured.slug}`}
                    className="inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change whitespace-nowrap shrink-0"
                  >
                    <span>LEER ENSAYO</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </TextReveal>
        </section>
      )}

      {/* Remaining Essays List */}
      {rest.length > 0 && (
        <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
          <div data-anim="stagger" className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-outline">
            {rest.map((article) => (
              <article
                key={article.slug}
                data-anim-item=""
                className="group/card border-r border-b border-outline bg-surface p-gutter-lg flex flex-col justify-between gap-gutter-lg"
              >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm uppercase text-muted">
                      <span className="text-accent-ink font-medium">{article.issue}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <Link to={`/journal/${article.slug}`} className="group block">
                      <AbstractPlate
                        variant={article.plateVariant}
                        label={article.issue}
                        className="group-hover/card:border-accent transition-colors duration-state-change"
                      />
                    </Link>

                    <h3 className="font-headline text-headline-lg-mobile md:text-[28px] md:leading-[1.15] uppercase text-on-surface">
                      <Link
                        to={`/journal/${article.slug}`}
                        className="group-hover/card:text-accent transition-colors duration-state-change"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="font-body text-body-md text-muted leading-[1.6]">
                      {article.excerpt}
                    </p>
                  </div>

                <div className="pt-gutter-md border-t border-outline-subtle flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-muted">
                    {article.author}
                  </span>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span>LEER ARTÍCULO</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:translate-x-1.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      </div>
    </div>
  );
};
