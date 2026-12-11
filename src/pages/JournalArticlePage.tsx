import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AbstractPlate } from '../components/AbstractPlate';
import { TextReveal } from '../components/MotionPrimitives';
import { JOURNAL_ARTICLES } from '../data/studioData';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export const JournalArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const index = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
  const article = index >= 0 ? JOURNAL_ARTICLES[index] : undefined;

  useDocumentTitle(article ? article.title : 'Artículo no encontrado');

  if (!article) {
    return (
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-accent-ink">
            ARTÍCULO NO ENCONTRADO
          </span>
          <h1 data-anim="lines" className="atlas-display-lg uppercase text-on-surface">
            ENSAYO FUERA DE ÍNDICE
          </h1>
          <p className="font-body text-body-md text-muted">
            El artículo que buscás no existe en el archivo actual del Journal.
          </p>
          <div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-md bg-primary text-on-primary border border-outline font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>VOLVER AL JOURNAL</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const prevArticle =
    JOURNAL_ARTICLES[(index - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
  const nextArticle = JOURNAL_ARTICLES[(index + 1) % JOURNAL_ARTICLES.length];

  return (
    <article>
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

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-lg border-b border-outline">
          <Link
            to="/journal"
            className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>VOLVER AL JOURNAL</span>
          </Link>

          <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm uppercase text-muted">
            <span className="text-accent-ink font-medium">{article.issue}</span>
            <span aria-hidden="true">·</span>
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
          </div>
        </div>

        <div className="pt-gutter-xl pb-gutter-lg max-w-5xl">
          <h1 data-anim="lines" className="font-display text-display-md-mobile md:text-display-lg uppercase text-on-surface">
            {article.title}
          </h1>
        </div>

        <p data-anim="fade" className="font-body text-body-lg-mobile md:text-[26px] md:leading-[1.35] text-muted max-w-3xl">
          {article.excerpt}
        </p>
      </section>

      {/* Cover Abstract Plate */}
      <section className="px-gutter-md md:px-page-margin py-gutter-xl border-b border-outline">
        <AbstractPlate
          variant={article.plateVariant}
          label={`${article.issue} — LÁMINA DE APERTURA`}
          year={article.date}
        />
      </section>

      {/* Essay Body */}
      <section className="px-gutter-md md:px-page-margin py-section border-b border-outline">
        <div className="grid grid-cols-12 gap-x-0 gap-y-gutter-xl md:gap-x-gutter-xl">
          {/* Author Sidebar */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="border border-outline p-gutter-lg bg-surface flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-muted">
                AUTORÍA
              </span>
              <span className="font-headline text-headline-md uppercase text-on-surface">
                {article.author}
              </span>
              <span className="font-label text-label-sm uppercase text-muted">
                {article.authorRole}
              </span>
            </div>

            <div className="border border-outline p-gutter-lg bg-surface-inverted text-on-surface-inverted">
              <span className="block font-label text-label-sm uppercase text-accent mb-gutter-sm">
                CITA EDITORIAL
              </span>
              <blockquote className="font-body text-[18px] leading-[1.45] text-on-surface-inverted">
                “{article.pullQuote}”
              </blockquote>
            </div>
          </aside>

          {/* Essay Prose */}
          <div className="col-span-12 lg:col-span-8 max-w-[68ch] flex flex-col gap-gutter-xl">
            {article.sections.map((section) => (
              <TextReveal key={section.heading}>
                <div className="flex flex-col gap-gutter-md">
                  <h2 className="font-headline text-headline-md uppercase text-on-surface pb-gutter-xs border-b border-outline-subtle">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="font-body text-[17px] leading-[1.75] text-on-surface">
                      {p}
                    </p>
                  ))}
                </div>
              </TextReveal>
            ))}

            <div className="pt-gutter-lg border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-muted">
                FIN DEL ENSAYO — {article.issue}
              </span>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-on-surface hover:text-accent border-b border-outline pb-1"
              >
                <span>CONVERSAR SOBRE ESTE TEMA</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Essay */}
      <section className="px-gutter-md md:px-page-margin border-b border-outline">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <Link
            to={`/journal/${prevArticle.slug}`}
            className="py-gutter-xl md:pr-gutter-lg border-b md:border-b-0 md:border-r border-outline flex flex-col gap-gutter-xs group hover:text-accent transition-colors duration-state-change"
          >
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-muted group-hover:text-accent">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
              <span>ENSAYO ANTERIOR</span>
            </span>
            <span className="font-headline text-headline-md uppercase">{prevArticle.title}</span>
          </Link>

          <Link
            to={`/journal/${nextArticle.slug}`}
            className="py-gutter-xl md:pl-gutter-lg flex flex-col items-start md:items-end gap-gutter-xs group hover:text-accent transition-colors duration-state-change"
          >
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-muted group-hover:text-accent">
              <span>ENSAYO SIGUIENTE</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
            <span className="font-headline text-headline-md uppercase md:text-right">
              {nextArticle.title}
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
};
