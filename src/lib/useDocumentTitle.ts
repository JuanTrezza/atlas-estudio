import { useEffect } from 'react';

const SITE_NAME = 'ATLAS — Estudio Creativo Independiente';

/** Actualiza document.title según la ruta. Sin argumento, usa el título del sitio. */
export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ATLAS` : SITE_NAME;
  }, [pageTitle]);
}
