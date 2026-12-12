import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { FEATURED_STUDENTS } from '../data/featuredStudents';
import {
  OFFICIAL_PLAYLIST_URL,
  PLAYLIST_VIDEO_TESTIMONIALS,
  VIDEO_TESTIMONIALS,
} from '../data/videoTestimonials';
import { STORY_CATEGORIES, STUDENT_STORIES } from '../data/successStories';
import { AUTHORIZED_PARTNER_LOGOS, REVIEWS_SUMMARY } from '../data/partnerLogos';
import { SuccessStoriesHero } from '../components/success-stories/SuccessStoriesHero';
import { FeaturedStudentGallery } from '../components/success-stories/FeaturedStudentGallery';
import { SuccessStoriesCTA } from '../components/success-stories/SuccessStoriesCTA';
import { VideoTestimonials } from '../components/success-stories/VideoTestimonials';
import { StudentStoryGrid } from '../components/success-stories/StudentStoryGrid';
import { ReviewsRecognition } from '../components/success-stories/ReviewsRecognition';
import { GoogleReviews } from '../components/reviews/GoogleReviews';
import { FinalSuccessCTA } from '../components/success-stories/FinalSuccessCTA';
import { VideoModal, type ActiveVideoModalData } from '../components/success-stories/VideoModal';
import { buildBreadcrumbListSchema, safeJsonLd, upsertCanonical, upsertMeta } from '../utils/seoHelpers';
import styles from '../components/success-stories/SuccessStories.module.css';

interface LayoutOutletContext {
  handleOpenDemo?: (courseName?: string) => void;
}

export function SuccessStoriesPage() {
  const outletContext = (useOutletContext() as LayoutOutletContext | null) || {};
  const handleOpenDemo = outletContext.handleOpenDemo || (() => {});
  const [activeVideo, setActiveVideo] = useState<ActiveVideoModalData | null>(null);

  useEffect(() => {
    const title = 'Success Stories | I-Medita Alumni Placements, Reviews & Career Journeys';
    document.title = title;

    const uniqueVideoTotal = new Set([
      ...VIDEO_TESTIMONIALS.map((v) => v.youtubeId),
      ...PLAYLIST_VIDEO_TESTIMONIALS.map((v) => v.youtubeId),
    ]).size;

    const pageDescription =
      `Explore 685+ verified I-Medita alumni success stories, ${uniqueVideoTotal}+ YouTube video journeys, CCIE & multi-vendor certification milestones, and 4.8 rating across 2,000+ Google reviews.`;

    upsertMeta('name', 'description', pageDescription);
    upsertMeta('property', 'og:title', 'Success Stories | I-Medita');
    upsertMeta('property', 'og:description', pageDescription);
    const canonicalUrl = upsertCanonical('https://www.imedita.com/success-stories/');
    upsertMeta('property', 'og:url', canonicalUrl);

    const schemaId = 'success-stories-jsonld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = safeJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: title,
          description: pageDescription,
          url: canonicalUrl,
          isPartOf: { '@id': 'https://www.imedita.com/#website' }
        },
        buildBreadcrumbListSchema([
          { name: 'Home', url: 'https://www.imedita.com/' },
          { name: 'Success Stories', url: canonicalUrl }
        ])
      ]
    });

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return () => {
      scriptEl?.remove();
    };
  }, []);

  const totalUniqueVideos = new Set([
    ...VIDEO_TESTIMONIALS.map((v) => v.youtubeId),
    ...PLAYLIST_VIDEO_TESTIMONIALS.map((v) => v.youtubeId),
  ]).size;

  const heroSpotlightStudents = [
    STUDENT_STORIES.find((s) => s.name === 'Mihir Modi'),
    STUDENT_STORIES.find((s) => s.name === 'Shreya Harinkhede'),
    STUDENT_STORIES.find((s) => s.name === 'Ashwin Yewale'),
    STUDENT_STORIES.find((s) => s.name === 'Kirti Mahajan'),
    STUDENT_STORIES.find((s) => s.name === 'Mukul Jain'),
  ].filter((s): s is (typeof STUDENT_STORIES)[number] => Boolean(s));

  return (
    <div className={styles.pageRoot}>
      <SuccessStoriesHero
        heroStories={heroSpotlightStudents}
        heroVideos={VIDEO_TESTIMONIALS}
        totalVideoCount={totalUniqueVideos}
        reviewRating={REVIEWS_SUMMARY.rating}
        reviewCount={REVIEWS_SUMMARY.reviewCount}
        googleReviewsUrl={
          REVIEWS_SUMMARY.googleReviewsUrl ||
          'https://www.google.com/search?q=imedita+reviews#lrd=0x3bc2bed1242c4465:0xcb8581575b0e15db,1,,,,'
        }
        onPlayVideo={setActiveVideo}
        onTalkToExpert={() => handleOpenDemo('Career Counselling — Success Stories')}
      />

      <FeaturedStudentGallery students={FEATURED_STUDENTS} />

      <SuccessStoriesCTA
        onTalkToExpert={() => handleOpenDemo('Multi-Track Job Guarantee Programs')}
      />

      <VideoTestimonials
        featuredVideos={VIDEO_TESTIMONIALS}
        playlistVideos={PLAYLIST_VIDEO_TESTIMONIALS}
        playlistUrl={OFFICIAL_PLAYLIST_URL}
        onPlayVideo={setActiveVideo}
      />

      <StudentStoryGrid
        stories={STUDENT_STORIES}
        categories={STORY_CATEGORIES}
        onPlayVideo={setActiveVideo}
      />

      <GoogleReviews />

      <ReviewsRecognition
        reviews={REVIEWS_SUMMARY}
        partners={AUTHORIZED_PARTNER_LOGOS}
        videoCount={totalUniqueVideos}
      />

      <FinalSuccessCTA
        alumniAvatars={STUDENT_STORIES.filter((s) => s.badgeType === 'certification').slice(0, 3)}
        onRequestCallback={() => handleOpenDemo('Request a Callback — Success Stories')}
      />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}

export default SuccessStoriesPage;
