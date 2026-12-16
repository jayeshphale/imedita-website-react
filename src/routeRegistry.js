export const PRELOADED_COMPONENTS = {};
export const PRELOADED_BLOG_ARTICLES = {};
export const PRELOADED_VOUCHER_PAGES = {};

export const ROUTE_LOADERS = {
  CoursePage: () =>
    import('./pages/courses/CoursePage').then((m) => m.CoursePage || m.default),
  CourseCategoryPage: () =>
    import('./pages/categories/CourseCategoryPage').then(
      (m) => m.CourseCategoryPage || m.default
    ),
  CCNACoursePage: () =>
    import('./pages/CCNACoursePage').then((m) => m.CCNACoursePage || m.default),
  AWSCertificationCostBlog: () =>
    import('./pages/AWSCertificationCostBlog').then(
      (m) => m.AWSCertificationCostBlog || m.default
    ),
  BlogIndexPage: () =>
    import('./pages/BlogIndexPage').then((m) => m.BlogIndexPage || m.default),
  BlogPostPage: () =>
    import('./pages/BlogPostPage').then((m) => m.BlogPostPage || m.default),
  VoucherPage: () =>
    import('./pages/VoucherPage').then((m) => m.VoucherPage || m.default),
  ContactPage: () =>
    import('./pages/ContactPage').then((m) => m.ContactPage || m.default),
  AboutPage: () =>
    import('./pages/AboutPage').then((m) => m.AboutPage || m.default),
  SuccessStoriesPage: () =>
    import('./pages/SuccessStoriesPage').then(
      (m) => m.SuccessStoriesPage || m.default
    ),
  TrainerProfilePage: () =>
    import('./pages/TrainerProfilePage').then(
      (m) => m.TrainerProfilePage || m.default
    ),
  GeoLandingPage: () =>
    import('./pages/GeoLandingPage').then((m) => m.GeoLandingPage || m.default),
  CoursesCatalogPage: () =>
    import('./pages/CoursesCatalogPage').then(
      (m) => m.CoursesCatalogPage || m.default
    ),
  InfoPage: () =>
    import('./pages/InfoPage').then((m) => m.InfoPage || m.default),
  NotFoundPage: () =>
    import('./pages/NotFoundPage').then((m) => m.NotFoundPage || m.default)
};

const GEO_ROUTE_SLUGS = new Set([
  'aws-training-course-pune',
  'ccie-training-delhi',
  'ccie-training-bangalore',
  'ccie-training-pune',
  'ccna-course-chennai',
  'ccna-training-bangalore',
  'ccna-training-delhi',
  'ccna-training-hyderabad',
  'ccna-training-course-pune',
  'ccna-bootcamp',
  'ccnp-training-bangalore',
  'ccnp-training-delhi',
  'ccnp-training-pune',
  'ccnp-bootcamp',
  'cloud-computing-courses-pune',
  'cyber-security-bootcamp',
  'cyber-security-course-pune',
  'ceh-ethical-hacking-training-pune',
  'ccie-bootcamp'
]);

const INFO_ROUTE_SLUGS = new Set([
  'corporate-training',
  'hire-from-us',
  'industrial-visit',
  'privacy-policy',
  'refund-policy',
  'terms-and-policies',
  'payment-modes',
  'myfees',
  'submit-support-ticket',
  'visa-help-desk',
  'accommodation-and-stay',
  'frequently-asked-questions',
  'register-for-demo',
  'interview-guides',
  'resume-samples',
  'free-courses',
  'gallery',
  'sitemap'
]);

function resolvePreloadKey(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return null;
  if (clean === 'courses') return 'CoursesCatalogPage';
  if (
    clean === 'courses/ccna-training' ||
    clean === 'courses/ccna-course' ||
    clean === 'courses/ccna' ||
    clean === 'ccna-training'
  ) {
    return 'CCNACoursePage';
  }
  if (clean.startsWith('courses/') || clean === 'ccna-automation-training') {
    return 'CoursePage';
  }
  if (clean.startsWith('course-category/')) return 'CourseCategoryPage';
  if (clean === 'blog') return 'BlogIndexPage';
  if (clean === 'blog/aws-certification-cost' || clean === 'aws-certification-cost') {
    return 'AWSCertificationCostBlog';
  }
  if (clean.startsWith('blog/')) return 'BlogPostPage';
  if (clean === 'vouchers' || clean.startsWith('vouchers/') || clean.startsWith('voucher/')) {
    return 'VoucherPage';
  }
  if (clean === 'contact' || clean === 'contact-us') return 'ContactPage';
  if (clean === 'about-us' || clean === 'about') return 'AboutPage';
  if (clean === 'success-stories' || clean === 'success-story') {
    return 'SuccessStoriesPage';
  }
  if (clean === 'trainers' || clean.startsWith('trainers/') || clean === 'our-trainers') {
    return 'TrainerProfilePage';
  }
  if (clean === 'events') return 'CoursesCatalogPage';
  if (GEO_ROUTE_SLUGS.has(clean)) return 'GeoLandingPage';
  if (INFO_ROUTE_SLUGS.has(clean)) return 'InfoPage';
  return 'NotFoundPage';
}

export async function preloadRouteForPath(pathname) {
  const key = resolvePreloadKey(pathname);
  if (!key || !ROUTE_LOADERS[key]) return;
  try {
    const tasks = [];
    if (!PRELOADED_COMPONENTS[key]) {
      tasks.push(
        ROUTE_LOADERS[key]().then((Comp) => {
          PRELOADED_COMPONENTS[key] = Comp;
        })
      );
    }
    if (key === 'BlogPostPage') {
      tasks.push(
        import('./data/blogs/manifest').then(async ({ getBlogManifestBySlug, loadBlogArticle }) => {
          const slug = pathname.replace(/^\/+blog\/|\/+$/gi, '').toLowerCase();
          const entry = getBlogManifestBySlug(slug);
          if (entry && !PRELOADED_BLOG_ARTICLES[entry.slug]) {
            PRELOADED_BLOG_ARTICLES[entry.slug] = await loadBlogArticle(entry.slug);
          }
        })
      );
    }
    if (key === 'VoucherPage') {
      tasks.push(
        import('./data/vouchers/manifest').then(async ({ getVoucherManifestByPath, loadVoucherPage }) => {
          const clean = pathname.endsWith('/') ? pathname : `${pathname}/`;
          const entry = getVoucherManifestByPath(clean);
          if (entry && !PRELOADED_VOUCHER_PAGES[entry.slug]) {
            PRELOADED_VOUCHER_PAGES[entry.slug] = await loadVoucherPage(entry.slug);
          }
        })
      );
    }
    await Promise.all(tasks);
  } catch {
    // Fallback to React.lazy / in-page async loader if preloading fails
  }
}
