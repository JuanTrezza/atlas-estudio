import { lazy } from 'react';

/**
 * Rutas secundarias y de detalle en chunks aparte (React.lazy). La home queda
 * en el bundle inicial. Cada loader se puede precargar: la transición de página
 * espera el chunk mientras la franja cubre la pantalla, y tras la carga inicial
 * se precargan todos en segundo plano.
 */
const loaders = {
  trabajos: () => import('../pages/TrabajosPage'),
  proyecto: () => import('../pages/ProjectDetailPage'),
  estudio: () => import('../pages/EstudioPage'),
  servicios: () => import('../pages/ServiciosPage'),
  journal: () => import('../pages/JournalPage'),
  articulo: () => import('../pages/JournalArticlePage'),
  contacto: () => import('../pages/ContactoPage'),
  notFound: () => import('../pages/NotFoundPage'),
};

export const TrabajosPage = lazy(() => loaders.trabajos().then((m) => ({ default: m.TrabajosPage })));
export const ProjectDetailPage = lazy(() =>
  loaders.proyecto().then((m) => ({ default: m.ProjectDetailPage }))
);
export const EstudioPage = lazy(() => loaders.estudio().then((m) => ({ default: m.EstudioPage })));
export const ServiciosPage = lazy(() => loaders.servicios().then((m) => ({ default: m.ServiciosPage })));
export const JournalPage = lazy(() => loaders.journal().then((m) => ({ default: m.JournalPage })));
export const JournalArticlePage = lazy(() =>
  loaders.articulo().then((m) => ({ default: m.JournalArticlePage }))
);
export const ContactoPage = lazy(() => loaders.contacto().then((m) => ({ default: m.ContactoPage })));
export const NotFoundPage = lazy(() => loaders.notFound().then((m) => ({ default: m.NotFoundPage })));

/** Precarga el chunk que corresponde a una ruta. Resuelve aunque falle la red. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const [first, second] = pathname.split('/').filter(Boolean);
  let loader: (() => Promise<unknown>) | null = null;
  if (!first) loader = null;
  else if (first === 'trabajos') loader = second ? loaders.proyecto : loaders.trabajos;
  else if (first === 'journal') loader = second ? loaders.articulo : loaders.journal;
  else if (first === 'estudio') loader = loaders.estudio;
  else if (first === 'servicios') loader = loaders.servicios;
  else if (first === 'contacto') loader = loaders.contacto;
  else loader = loaders.notFound;
  return loader ? loader().catch(() => undefined) : Promise.resolve();
}

export function preloadAllRoutes(): void {
  Object.values(loaders).forEach((load) => {
    load().catch(() => undefined);
  });
}
