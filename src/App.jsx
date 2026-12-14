import React, { Component, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/scroll-animations.css';

import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';

const CoursePage = lazy(() =>
  import('./pages/courses/CoursePage').then((m) => ({ default: m.CoursePage || m.default }))
);
const CourseCategoryPage = lazy(() =>
  import('./pages/categories/CourseCategoryPage').then((m) => ({
    default: m.CourseCategoryPage || m.default
  }))
);
const CCNACoursePage = lazy(() =>
  import('./pages/CCNACoursePage').then((m) => ({ default: m.CCNACoursePage || m.default }))
);
const AWSCertificationCostBlog = lazy(() =>
  import('./pages/AWSCertificationCostBlog').then((m) => ({ default: m.AWSCertificationCostBlog || m.default }))
);
const BlogIndexPage = lazy(() =>
  import('./pages/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage || m.default }))
);
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage || m.default }))
);
const VoucherPage = lazy(() =>
  import('./pages/VoucherPage').then((m) => ({ default: m.VoucherPage || m.default }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage || m.default }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage || m.default }))
);
const SuccessStoriesPage = lazy(() =>
  import('./pages/SuccessStoriesPage').then((m) => ({
    default: m.SuccessStoriesPage || m.default
  }))
);
const TrainerProfilePage = lazy(() =>
  import('./pages/TrainerProfilePage').then((m) => ({ default: m.TrainerProfilePage || m.default }))
);
const GeoLandingPage = lazy(() =>
  import('./pages/GeoLandingPage').then((m) => ({ default: m.GeoLandingPage || m.default }))
);
const CoursesCatalogPage = lazy(() =>
  import('./pages/CoursesCatalogPage').then((m) => ({
    default: m.CoursesCatalogPage || m.default
  }))
);
const InfoPage = lazy(() =>
  import('./pages/InfoPage').then((m) => ({ default: m.InfoPage || m.default }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage || m.default }))
);

const PageFallback = () => (
  <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div
      style={{
        width: '34px',
        height: '34px',
        border: '3px solid #e2e8f0',
        borderTopColor: '#0b63e5',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite'
      }}
    />
  </div>
);

export function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route
            path="courses"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursesCatalogPage />
              </Suspense>
            }
          />
          <Route
            path="courses/"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursesCatalogPage />
              </Suspense>
            }
          />
          
          <Route
            path="courses/:courseSlug"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursePage />
              </Suspense>
            }
          />
          <Route
            path="courses/:courseSlug/"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursePage />
              </Suspense>
            }
          />
          <Route
            path="course-category/:categorySlug"
            element={
              <Suspense fallback={<PageFallback />}>
                <CourseCategoryPage />
              </Suspense>
            }
          />
          <Route
            path="course-category/:categorySlug/"
            element={
              <Suspense fallback={<PageFallback />}>
                <CourseCategoryPage />
              </Suspense>
            }
          />
          <Route
            path="courses/ccna-training"
            element={
              <Suspense fallback={<PageFallback />}>
                <CCNACoursePage />
              </Suspense>
            }
          />
          <Route
            path="courses/ccna-training/"
            element={
              <Suspense fallback={<PageFallback />}>
                <CCNACoursePage />
              </Suspense>
            }
          />
          <Route
            path="courses/ccna-automation-training"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursePage explicitSlug="ccna-automation-training" />
              </Suspense>
            }
          />
          <Route
            path="courses/ccna-automation-training/"
            element={
              <Suspense fallback={<PageFallback />}>
                <CoursePage explicitSlug="ccna-automation-training" />
              </Suspense>
            }
          />
          <Route
            path="courses/cisco-ccnp-security-training"
            element={<Navigate to="/courses/ccnp-security-training/" replace />}
          />
          <Route
            path="courses/cisco-ccnp-security-training/"
            element={<Navigate to="/courses/ccnp-security-training/" replace />}
          />
          <Route
            path="blog"
            element={
              <Suspense fallback={<PageFallback />}>
                <BlogIndexPage />
              </Suspense>
            }
          />
          <Route
            path="blog/"
            element={
              <Suspense fallback={<PageFallback />}>
                <BlogIndexPage />
              </Suspense>
            }
          />
          <Route
            path="blog/aws-certification-cost"
            element={
              <Suspense fallback={<PageFallback />}>
                <AWSCertificationCostBlog />
              </Suspense>
            }
          />
          <Route
            path="blog/aws-certification-cost/"
            element={
              <Suspense fallback={<PageFallback />}>
                <AWSCertificationCostBlog />
              </Suspense>
            }
          />
          <Route
            path="blog/:blogSlug"
            element={
              <Suspense fallback={<PageFallback />}>
                <BlogPostPage />
              </Suspense>
            }
          />
          <Route
            path="blog/:blogSlug/"
            element={
              <Suspense fallback={<PageFallback />}>
                <BlogPostPage />
              </Suspense>
            }
          />

          {/* Exam Voucher Hub, Vendor Categories & 25 Individual Voucher Pages */}
          <Route
            path="vouchers"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage explicitPath="/vouchers/" />
              </Suspense>
            }
          />
          <Route
            path="vouchers/"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage explicitPath="/vouchers/" />
              </Suspense>
            }
          />
          <Route
            path="voucher/:voucherSlug"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage />
              </Suspense>
            }
          />
          <Route
            path="voucher/:voucherSlug/"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage />
              </Suspense>
            }
          />
          <Route
            path="vouchers/:voucherSlug"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage />
              </Suspense>
            }
          />
          <Route
            path="vouchers/:voucherSlug/"
            element={
              <Suspense fallback={<PageFallback />}>
                <VoucherPage />
              </Suspense>
            }
          />

          {/* Contact Us Page */}
          <Route
            path="contact"
            element={
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path="contact/"
            element={
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path="contact-us"
            element={
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path="contact-us/"
            element={
              <Suspense fallback={<PageFallback />}>
                <ContactPage />
              </Suspense>
            }
          />

          {/* About Us Page */}
          <Route
            path="about-us"
            element={
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="about-us/"
            element={
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path="about/"
            element={
              <Suspense fallback={<PageFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          
          {/* Success Stories Page */}
          <Route
            path="success-stories"
            element={
              <Suspense fallback={<PageFallback />}>
                <SuccessStoriesPage />
              </Suspense>
            }
          />
          <Route
            path="success-stories/"
            element={
              <Suspense fallback={<PageFallback />}>
                <SuccessStoriesPage />
              </Suspense>
            }
          />
          <Route path="success-story" element={<Navigate to="/success-stories/" replace />} />
          <Route path="success-story/" element={<Navigate to="/success-stories/" replace />} />

          {/* Trainers & Individual Instructor Profile Pages */}
          <Route
            path="trainers"
            element={
              <Suspense fallback={<PageFallback />}>
                <TrainerProfilePage />
              </Suspense>
            }
          />
          <Route
            path="trainers/"
            element={
              <Suspense fallback={<PageFallback />}>
                <TrainerProfilePage />
              </Suspense>
            }
          />
          <Route
            path="trainers/:trainerId"
            element={
              <Suspense fallback={<PageFallback />}>
                <TrainerProfilePage />
              </Suspense>
            }
          />
          <Route
            path="trainers/:trainerId/"
            element={
              <Suspense fallback={<PageFallback />}>
                <TrainerProfilePage />
              </Suspense>
            }
          />

          {/* SEO & Alternative URL Alias Redirects for CCNA */}
          <Route path="courses/ccna-course" element={<Navigate to="/courses/ccna-training" replace />} />
          <Route path="courses/ccna" element={<Navigate to="/courses/ccna-training" replace />} />
          <Route path="ccna-training" element={<Navigate to="/courses/ccna-training" replace />} />

          {/* SEO & Alternative URL Alias Redirects for CCNA Automation */}
          <Route path="courses/cisco-ccna-automation-training" element={<Navigate to="/courses/ccna-automation-training" replace />} />
          <Route path="courses/ccna-automation" element={<Navigate to="/courses/ccna-automation-training" replace />} />
          <Route path="ccna-automation-training" element={<Navigate to="/courses/ccna-automation-training" replace />} />

          {/* SEO & Alternative URL Alias Redirects for AWS Blog */}
          <Route path="aws-certification-cost" element={<Navigate to="/blog/aws-certification-cost" replace />} />
          <Route path="aws-certification-cost/" element={<Navigate to="/blog/aws-certification-cost" replace />} />

          {/* Independent Geo-Targeted & Bootcamp SEO Landing Pages (All 19 Routes) */}
          <Route path="aws-training-course-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="awsPune" /></Suspense>} />
          <Route path="aws-training-course-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="awsPune" /></Suspense>} />
          <Route path="ccie-training-delhi" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieDelhi" /></Suspense>} />
          <Route path="ccie-training-delhi/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieDelhi" /></Suspense>} />
          <Route path="ccie-training-bangalore" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieBangalore" /></Suspense>} />
          <Route path="ccie-training-bangalore/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieBangalore" /></Suspense>} />
          <Route path="ccie-training-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cciePune" /></Suspense>} />
          <Route path="ccie-training-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cciePune" /></Suspense>} />
          <Route path="ccna-course-chennai" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaChennai" /></Suspense>} />
          <Route path="ccna-course-chennai/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaChennai" /></Suspense>} />
          <Route path="ccna-training-bangalore" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaBangalore" /></Suspense>} />
          <Route path="ccna-training-bangalore/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaBangalore" /></Suspense>} />
          <Route path="ccna-training-delhi" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaDelhi" /></Suspense>} />
          <Route path="ccna-training-delhi/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaDelhi" /></Suspense>} />
          <Route path="ccna-training-hyderabad" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaHyderabad" /></Suspense>} />
          <Route path="ccna-training-hyderabad/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaHyderabad" /></Suspense>} />
          <Route path="ccna-training-course-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaPune" /></Suspense>} />
          <Route path="ccna-training-course-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaPune" /></Suspense>} />
          <Route path="ccna-bootcamp" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaBootcamp" /></Suspense>} />
          <Route path="ccna-bootcamp/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnaBootcamp" /></Suspense>} />
          <Route path="ccnp-training-bangalore" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpBangalore" /></Suspense>} />
          <Route path="ccnp-training-bangalore/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpBangalore" /></Suspense>} />
          <Route path="ccnp-training-delhi" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpDelhi" /></Suspense>} />
          <Route path="ccnp-training-delhi/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpDelhi" /></Suspense>} />
          <Route path="ccnp-training-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpPune" /></Suspense>} />
          <Route path="ccnp-training-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpPune" /></Suspense>} />
          <Route path="ccnp-bootcamp" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpBootcamp" /></Suspense>} />
          <Route path="ccnp-bootcamp/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccnpBootcamp" /></Suspense>} />
          <Route path="cloud-computing-courses-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cloudPune" /></Suspense>} />
          <Route path="cloud-computing-courses-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cloudPune" /></Suspense>} />
          <Route path="cyber-security-bootcamp" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cyberSecurityBootcamp" /></Suspense>} />
          <Route path="cyber-security-bootcamp/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cyberSecurityBootcamp" /></Suspense>} />
          <Route path="cyber-security-course-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cyberSecurityPune" /></Suspense>} />
          <Route path="cyber-security-course-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cyberSecurityPune" /></Suspense>} />
          <Route path="ceh-ethical-hacking-training-pune" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cehPune" /></Suspense>} />
          <Route path="ceh-ethical-hacking-training-pune/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="cehPune" /></Suspense>} />
          <Route path="ccie-bootcamp" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieBootcamp" /></Suspense>} />
          <Route path="ccie-bootcamp/" element={<Suspense fallback={<PageFallback />}><GeoLandingPage landingKey="ccieBootcamp" /></Suspense>} />

          {/* Production Parity Info, B2B, Legal, International, Utility & Resource Routes */}
          <Route path="events" element={<Navigate to="/courses/" replace />} />
          <Route path="events/" element={<Navigate to="/courses/" replace />} />
          <Route path="our-trainers" element={<Navigate to="/trainers/" replace />} />
          <Route path="our-trainers/" element={<Navigate to="/trainers/" replace />} />
          <Route path="corporate-training" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="corporate-training" /></Suspense>} />
          <Route path="corporate-training/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="corporate-training" /></Suspense>} />
          <Route path="hire-from-us" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="hire-from-us" /></Suspense>} />
          <Route path="hire-from-us/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="hire-from-us" /></Suspense>} />
          <Route path="industrial-visit" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="industrial-visit" /></Suspense>} />
          <Route path="industrial-visit/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="industrial-visit" /></Suspense>} />
          <Route path="privacy-policy" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="privacy-policy" /></Suspense>} />
          <Route path="privacy-policy/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="privacy-policy" /></Suspense>} />
          <Route path="refund-policy" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="refund-policy" /></Suspense>} />
          <Route path="refund-policy/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="refund-policy" /></Suspense>} />
          <Route path="terms-and-policies" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="terms-and-policies" /></Suspense>} />
          <Route path="terms-and-policies/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="terms-and-policies" /></Suspense>} />
          <Route path="payment-modes" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="payment-modes" /></Suspense>} />
          <Route path="payment-modes/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="payment-modes" /></Suspense>} />
          <Route path="myfees" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="myfees" /></Suspense>} />
          <Route path="myfees/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="myfees" /></Suspense>} />
          <Route path="submit-support-ticket" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="submit-support-ticket" /></Suspense>} />
          <Route path="submit-support-ticket/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="submit-support-ticket" /></Suspense>} />
          <Route path="visa-help-desk" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="visa-help-desk" /></Suspense>} />
          <Route path="visa-help-desk/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="visa-help-desk" /></Suspense>} />
          <Route path="accommodation-and-stay" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="accommodation-and-stay" /></Suspense>} />
          <Route path="accommodation-and-stay/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="accommodation-and-stay" /></Suspense>} />
          <Route path="frequently-asked-questions" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="frequently-asked-questions" /></Suspense>} />
          <Route path="frequently-asked-questions/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="frequently-asked-questions" /></Suspense>} />
          <Route path="register-for-demo" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="register-for-demo" /></Suspense>} />
          <Route path="register-for-demo/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="register-for-demo" /></Suspense>} />
          <Route path="interview-guides" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="interview-guides" /></Suspense>} />
          <Route path="interview-guides/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="interview-guides" /></Suspense>} />
          <Route path="resume-samples" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="resume-samples" /></Suspense>} />
          <Route path="resume-samples/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="resume-samples" /></Suspense>} />
          <Route path="free-courses" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="free-courses" /></Suspense>} />
          <Route path="free-courses/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="free-courses" /></Suspense>} />
          <Route path="gallery" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="gallery" /></Suspense>} />
          <Route path="gallery/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="gallery" /></Suspense>} />
          <Route path="sitemap" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="sitemap" /></Suspense>} />
          <Route path="sitemap/" element={<Suspense fallback={<PageFallback />}><InfoPage pageSlug="sitemap" /></Suspense>} />

          <Route
            path="*"
            element={
              <Suspense fallback={<PageFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
  );
}

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            fontFamily: 'var(--font-sans, system-ui, sans-serif)',
            color: '#0f172a'
          }}
        >
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Something went wrong loading this page
          </h1>
          <p style={{ color: '#475569', marginBottom: '1.25rem', maxWidth: '460px' }}>
            A temporary display error occurred while loading page assets. Reloading usually resolves this immediately.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '0.65rem 1.25rem',
                borderRadius: '8px',
                border: 'none',
                background: '#0b63e5',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Reload Page
            </button>
            <a
              href="/"
              style={{
                padding: '0.65rem 1.25rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                color: '#0f172a',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              Go Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <AppErrorBoundary>
        <AppRoutes />
      </AppErrorBoundary>
    </BrowserRouter>
  );
}
