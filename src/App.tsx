import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AnimatedPage, PageFallback } from './components/AnimatedPage';
import { Layout } from './components/Layout';
import { RouteTransition } from './components/RouteTransition';
import { HomePage } from './pages/HomePage';
import {
  ContactoPage,
  EstudioPage,
  JournalArticlePage,
  JournalPage,
  NotFoundPage,
  ProjectDetailPage,
  ServiciosPage,
  TrabajosPage,
} from './lib/routes';

export default function App() {
  return (
    <Layout>
      <RouteTransition>
        {(location) => (
          <Suspense fallback={<PageFallback />}>
            <AnimatedPage key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/trabajos" element={<TrabajosPage />} />
                <Route path="/trabajos/:slug" element={<ProjectDetailPage />} />
                <Route path="/estudio" element={<EstudioPage />} />
                <Route path="/servicios" element={<ServiciosPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/journal/:slug" element={<JournalArticlePage />} />
                <Route path="/contacto" element={<ContactoPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </AnimatedPage>
          </Suspense>
        )}
      </RouteTransition>
    </Layout>
  );
}
