import { useEffect } from 'react';
import { Route, Routes, useLocation, Link } from 'react-router-dom';
import { HomePage } from '../pages/public/HomePage';
import { FindJobsPage } from '../pages/public/FindJobsPage';
import { JobDetailsPage } from '../pages/public/JobDetailsPage';
import { AboutPage } from '../pages/public/AboutPage';
import { EventsPage } from '../pages/public/EventsPage';
import { AdvertisePage } from '../pages/public/AdvertisePage';
import { HelpPage } from '../pages/public/HelpPage';
import { ContactPage } from '../pages/public/ContactPage';
import { FaqPage } from '../pages/public/FaqPage';
import { PolicyPage } from '../pages/public/PolicyPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { AdminLoginPage } from '../pages/auth/AdminLoginPage';
import { SeekerDashboardPage } from '../pages/seeker/SeekerDashboardPage';
import { EmployerDashboardPage } from '../pages/employer/EmployerDashboardPage';
import { PostJobPage } from '../pages/employer/PostJobPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { MainLayout } from '../layouts/MainLayout';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <MainLayout>
      <div className="bk-container py-20 text-center">
        <h1 className="text-4xl font-extrabold text-[#102B57]">404</h1>
        <p className="text-base text-[#64748B] mt-2">
          The page you requested could not be found.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center px-6 py-3 rounded-full bg-[#102B57] text-white text-sm font-semibold"
        >
          Back to Homepage
        </Link>
      </div>
    </MainLayout>
  );
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<FindJobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/advertise" element={<AdvertisePage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
        <Route path="/terms" element={<PolicyPage type="terms" />} />
        <Route path="/cookie-policy" element={<PolicyPage type="cookies" />} />
        <Route path="/anti-scam" element={<PolicyPage type="anti-scam" />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        <Route path="/seeker/dashboard" element={<SeekerDashboardPage />} />
        <Route path="/employer/dashboard" element={<EmployerDashboardPage />} />
        <Route path="/post-job" element={<PostJobPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
