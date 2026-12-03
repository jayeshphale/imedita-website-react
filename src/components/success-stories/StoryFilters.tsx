import React from 'react';
import { Search, X } from 'lucide-react';
import type { StoryCategory } from '../../types/successStory';
import styles from './SuccessStories.module.css';

interface StoryFiltersProps {
  categories: StoryCategory[];
  activeCategory: StoryCategory;
  categoryCounts: Record<StoryCategory, number>;
  searchQuery: string;
  onCategoryChange: (category: StoryCategory) => void;
  onSearchChange: (value: string) => void;
}

export function StoryFilters({
  categories,
  activeCategory,
  categoryCounts,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}: StoryFiltersProps) {
  return (
    <div className={styles.filterToolbar} role="region" aria-label="Filter student stories">
      <div className={styles.filterPills} role="tablist" aria-label="Story category filters">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(category)}
              className={`${styles.filterPill} ${isActive ? styles.filterPillActive : ''}`}
            >
              {category} ({categoryCounts[category] ?? 0})
            </button>
          );
        })}
      </div>

      <div className={styles.searchWrap}>
        <Search size={16} className={styles.searchIcon} aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search student, company, or cert..."
          aria-label="Search student testimonials by name, employer, or certification"
          className={styles.searchInput}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className={styles.clearSearchBtn}
            aria-label="Clear search query"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
