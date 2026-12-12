import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import styles from './SuccessStories.module.css';

export interface ActiveVideoModalData {
  youtubeId: string;
  title: string;
  studentName: string;
}

interface VideoModalProps {
  video: ActiveVideoModalData | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!video) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.modalDialog}>
        <div className={styles.modalTopBar}>
          <h3 id="video-modal-title" className={styles.modalTitle}>
            {video.studentName} — {video.title}
          </h3>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.modalCloseBtn}
            onClick={onClose}
            aria-label="Close video player"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.modalIframeWrap}>
          <iframe
            className={styles.modalIframe}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={`${video.studentName} — ${video.title}`}
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
