import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { Layout } from './components/Layout.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ApartmentsPage } from './pages/ApartmentsPage.jsx';
import { ApartmentDetailPage } from './pages/ApartmentDetailPage.jsx';
import { GalleryPage } from './pages/GalleryPage.jsx';
import { BookingPage } from './pages/BookingPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { AdminLoginPage } from './pages/AdminLoginPage.jsx';
import { AdminRegisterPage } from './pages/AdminRegisterPage.jsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="apartments" element={<ApartmentsPage />} />
            <Route path="apartments/:id" element={<ApartmentDetailPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="booking" element={<BookingPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="admin/login" element={<AdminLoginPage />} />
            <Route path="admin/register" element={<AdminRegisterPage />} />
            <Route path="admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
