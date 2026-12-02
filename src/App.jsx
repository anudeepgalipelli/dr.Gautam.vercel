import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ContentProvider } from './lib/contentContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { DoctorPage } from './pages/DoctorPage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { HealthToolsPage } from './pages/HealthToolsPage';
import { ContactPage } from './pages/ContactPage';
import { CreditsPage } from './pages/CreditsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route
          element={
            <ContentProvider>
              <Layout />
            </ContentProvider>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="doctor" element={<DoctorPage />} />
          <Route path="patient-guide" element={<PatientGuidePage />} />
          <Route path="health-tools" element={<HealthToolsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
