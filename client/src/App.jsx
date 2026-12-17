import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SeoManager from './components/SeoManager';
import WhatsAppWidget from './components/WhatsAppWidget';
import HomePage from './pages/HomePage';

const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProcessPage = lazy(() => import('./pages/ProcessPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const TrademarkClassesPage = lazy(() => import('./pages/TrademarkClassesPage'));
const TrademarkClassDetailPage = lazy(() => import('./pages/TrademarkClassDetailPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const ToolsPage = lazy(() => import('./pages/ToolsPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const RefundPage = lazy(() => import('./pages/RefundPage'));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SeoManager />
      <ScrollToTop />
      <Navbar />

      <main style={{ flex: 1 }}>
        <Suspense fallback={<div className="container" style={{ padding: '48px 0' }}>Loading...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />

            {/* Dedicated SEO Service URLs */}
            <Route path="/trademark-registration" element={<ServiceDetailPage routeSlug="trademark-registration" />} />
            <Route path="/trademark-search" element={<ServiceDetailPage routeSlug="trademark-search" />} />
            <Route path="/trademark-objection" element={<ServiceDetailPage routeSlug="trademark-objection" />} />
            <Route path="/trademark-renewal" element={<ServiceDetailPage routeSlug="trademark-renewal" />} />
            <Route path="/trademark-assignment" element={<ServiceDetailPage routeSlug="trademark-assignment" />} />
            <Route path="/brand-protection" element={<ServiceDetailPage routeSlug="brand-protection" />} />
            <Route path="/trademark-opposition" element={<ServiceDetailPage routeSlug="trademark-opposition" />} />
            <Route path="/trademark-status" element={<ServiceDetailPage routeSlug="trademark-status" />} />
            <Route path="/trademark-registration-fees" element={<ServiceDetailPage routeSlug="trademark-registration-fees" />} />
            <Route path="/logo-registration" element={<ServiceDetailPage routeSlug="logo-registration" />} />
            <Route path="/brand-registration" element={<ServiceDetailPage routeSlug="brand-registration" />} />

            {/* 45 Nice Trademark Classes */}
            <Route path="/trademark-classes" element={<TrademarkClassesPage />} />
            <Route path="/trademark-class/:classNumber" element={<TrademarkClassDetailPage />} />

            {/* Blog & Free Tools */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/tools" element={<ToolsPage />} />

            {/* Core & Legal Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPage />} />
            <Route path="/refund-policy" element={<RefundPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* Custom 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
