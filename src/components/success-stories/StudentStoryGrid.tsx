import React, { useMemo, useState } from 'react';
import { ChevronDown, Users } from 'lucide-react';
import type { StoryCategory, StudentStory } from '../../types/successStory';
import { StoryFilters } from './StoryFilters';
import { StudentStoryCard } from './StudentStoryCard';
import type { ActiveVideoModalData } from './VideoModal';
import styles from './SuccessStories.module.css';

interface StudentStoryGridProps {
  stories: StudentStory[];
  categories: StoryCategory[];
  onPlayVideo: (video: ActiveVideoModalData) => void;
}

const PAGE_SIZE = 12;

export function StudentStoryGrid({ stories, categories, onPlayVideo }: StudentStoryGridProps) {
  const [activeCategory, setActiveCategory] = useState<StoryCategory>('All Stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryCounts = useMemo(() => {
    const counts = {
      'All Stories': stories.length,
    } as Record<StoryCategory, number>;

    for (const cat of categories) {
      if (cat === 'All Stories') continue;
      counts[cat] = stories.filter((s) => s.categories.includes(cat)).length;
    }
    return counts;
  }, [stories, categories]);

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return stories.filter((story) => {
      const matchesCategory =
        activeCategory === 'All Stories' || story.categories.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        story.name.toLowerCase().includes(query) ||
        story.badgeLabel.toLowerCase().includes(query) ||
        story.quote.toLowerCase().includes(query) ||
        (story.courseLink?.label.toLowerCase().includes(query) ?? false)
      );
    });
  }, [stories, activeCategory, searchQuery]);

  const visibleStories = filteredStories.slice(0, visibleCount);
  const hasMore = visibleCount < filteredStories.length;

  const handleCategoryChange = (cat: StoryCategory) => {
    setActiveCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const getVariant = (idx: number, total: number): 'spread' | 'accent' | 'standard' => {
    if (total > 2 && idx % 7 === 0) return 'spread';
    if (idx % 3 === 1) return 'accent';
    return 'standard';
  };

  return (
    <section
      id="student-stories"
      className={styles.editorialSection}
      aria-labelledby="growth-stories-heading"
    >
      <div className={styles.container}>
        <header className={styles.editorialHeaderRow}>
          <div>
            <span className={styles.sectionIndex}>
              <Users size={14} aria-hidden="true" />
              CHAPTER 03 · STUDENT ARCHIVE
            </span>
            <h2 id="growth-stories-heading" className={styles.sectionHeading}>
              Stories of Growth{' '}
              <span className={styles.sectionHeadingSerif}>&amp; Achievement</span>
            </h2>
          </div>
          <p className={styles.sectionLead}>
            Browse curated alumni stories from 685+ verified transformations across CCIE,
            multi-vendor firewalls, cloud architecture, and enterprise network engineering.
          </p>
        </header>

        <StoryFilters
          categories={categories}
          activeCategory={activeCategory}
          categoryCounts={categoryCounts}
          searchQuery={searchQuery}
          onCategoryChange={handleCategoryChange}
          onSearchChange={handleSearchChange}
        />

        <div className={styles.resultsMetaRow}>
          <span>
            Showing <strong>{visibleStories.length}</strong> of{' '}
            <strong>{filteredStories.length}</strong>{' '}
            {filteredStories.length === 1 ? 'story' : 'stories'}
            {activeCategory !== 'All Stories' ? ` in ${activeCategory}` : ''}
          </span>
          {(activeCategory !== 'All Stories' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Stories');
                setSearchQuery('');
                setVisibleCount(PAGE_SIZE);
              }}
              className={styles.watchStoryTextBtn}
            >
              Reset filters
            </button>
          )}
        </div>

        {visibleStories.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.sectionLead} style={{ margin: '0 auto' }}>
              No student stories matched “{searchQuery}”. Try clearing your search or selecting All
              Stories.
            </p>
          </div>
        ) : (
          <div className={styles.storiesMosaic}>
            {visibleStories.map((story, idx) => (
              <StudentStoryCard
                key={story.id}
                story={story}
                variant={getVariant(idx, visibleStories.length)}
                onPlayVideo={onPlayVideo}
              />
            ))}
          </div>
        )}

        {hasMore && (
          <div className={styles.loadMoreWrap}>
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className={styles.loadMoreBtn}
            >
              <span>
                Load More Stories ({filteredStories.length - visibleStories.length} remaining)
              </span>
              <ChevronDown size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
