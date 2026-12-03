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
import { FinalSuccessCTA } from '../components/success-stories/FinalSuccessCTA';
import { VideoModal, type ActiveVideoModalData } from '../components/success-stories/VideoModal';
import styles from '../components/success-stories/SuccessStories.module.css';

interface LayoutOutletContext {
  handleOpenDemo?: (courseName?: string) => void;
}

export function SuccessStoriesPage() {
  const outletContext = (useOutletContext() as LayoutOutletContext | null) || {};
  const handleOpenDemo = outletContext.handleOpenDemo || (() => {});
  const [activeVideo, setActiveVideo] = useState<ActiveVideoModalData | null>(null);

  useEffect(() => {
    document.title = 'Success Stories | I-Medita Alumni Placements, Reviews & Career Journeys';

    const setMetaTag = (attrName: 'name' | 'property', key: string, content: string) => {
      let tag = document.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const pageDescription =
      'Explore verified I-Medita student success stories, video journeys, CCIE & multi-vendor certification milestones, 4.8 rating across 1,689 reviews, and alumni placements.';

    setMetaTag('name', 'description', pageDescription);
    setMetaTag('property', 'og:title', 'Success Stories | I-Medita');
    setMetaTag('property', 'og:description', pageDescription);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.imedita.com/success-stories/');

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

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
        totalStoriesCount={STUDENT_STORIES.length}
        reviewRating={REVIEWS_SUMMARY.rating}
        reviewCount={REVIEWS_SUMMARY.reviewCount}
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

      <ReviewsRecognition
        reviews={REVIEWS_SUMMARY}
        partners={AUTHORIZED_PARTNER_LOGOS}
        totalStoriesCount={STUDENT_STORIES.length}
        featuredCount={FEATURED_STUDENTS.length}
        videoCount={VIDEO_TESTIMONIALS.length + PLAYLIST_VIDEO_TESTIMONIALS.length}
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
