import React, { lazy, Suspense } from 'react';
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
const CCNAAutomationCoursePage = lazy(() =>
  import('./pages/CCNAAutomationCoursePage').then((m) => ({ default: m.CCNAAutomationCoursePage || m.default }))
);
const AWSCertificationCostBlog = lazy(() =>
  import('./pages/AWSCertificationCostBlog').then((m) => ({ default: m.AWSCertificationCostBlog || m.default }))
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          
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

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
