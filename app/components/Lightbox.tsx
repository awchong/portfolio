'use client';

import { useEffect, useRef } from 'react';
import styles from './Lightbox.module.css';

interface LightboxProps {
  caption: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function Lightbox({ caption, onClose, children }: LightboxProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Keyboard access: move focus into the dialog when it opens, and return it to
  // whatever opened it (the enlargeable image) when it closes
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    overlayRef.current?.focus();
    return () => opener?.focus();
  }, []);

  useEffect(() => {
    // Prevent body scroll while open
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Nothing inside is focusable, so keep Tab from leaving the dialog
      if (e.key === 'Tab') e.preventDefault();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    /* Click the backdrop to dismiss */
    <div
      ref={overlayRef}
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      tabIndex={-1}
    >
      {/* Stop propagation so clicking the content doesn't close */}
      <figure
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <figcaption className={styles.caption}>{caption}</figcaption>
      </figure>
    </div>
  );
}
