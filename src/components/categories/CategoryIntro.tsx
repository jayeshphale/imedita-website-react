import React from 'react';
import { Info } from 'lucide-react';
import styles from './CategoryPage.module.css';

interface CategoryIntroProps {
  note?: string;
}

export const CategoryIntro: React.FC<CategoryIntroProps> = ({ note }) => {
  if (!note) return null;

  return (
    <div className={styles.introNoticeWrap}>
      <div className={styles.container}>
        <div className={styles.introNoticeCard} role="note">
          <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{note}</span>
        </div>
      </div>
    </div>
  );
};
