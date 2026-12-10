import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ContactoPage } from './pages/ContactoPage';
import { EstudioPage } from './pages/EstudioPage';
import { HomePage } from './pages/HomePage';
import { JournalArticlePage } from './pages/JournalArticlePage';
import { JournalPage } from './pages/JournalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServiciosPage } from './pages/ServiciosPage';
import { TrabajosPage } from './pages/TrabajosPage';

export default function App() {
  return (
    <Layout>
      <Routes>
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
    </Layout>
  );
}
