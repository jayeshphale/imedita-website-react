import React from 'react';
import { Link } from 'react-router-dom';
import styles from './CategoryPage.module.css';

interface CategoryBreadcrumbsProps {
  label: string;
}

export const CategoryBreadcrumbs: React.FC<CategoryBreadcrumbsProps> = ({ label }) => {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb navigation">
      <Link to="/" className={styles.breadcrumbLink}>
        Home
      </Link>
      <span className={styles.breadcrumbSep} aria-hidden="true">
        /
      </span>
      <Link to="/#courses" className={styles.breadcrumbLink}>
        Live Training
      </Link>
      <span className={styles.breadcrumbSep} aria-hidden="true">
        /
      </span>
      <span className={styles.breadcrumbCurrent} aria-current="page">
        {label}
      </span>
    </nav>
  );
};
