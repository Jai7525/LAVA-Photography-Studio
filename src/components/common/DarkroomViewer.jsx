import React, { useEffect } from 'react';
import './DarkroomViewer.css';

export default function DarkroomViewer({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="darkroom"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt || item.title || 'Photograph viewer'}
      onClick={onClose}
    >
      <button
        type="button"
        className="darkroom__close"
        onClick={onClose}
        aria-label="Close photograph viewer"
      >
        CLOSE
      </button>

      <div className="darkroom__frame" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.src}
          alt={item.alt || item.title || ''}
          className="darkroom__img"
        />
        <div className="darkroom__meta">
          {item.title && <span className="darkroom__title">{item.title}</span>}
          {item.exif && <span className="exif-caption">{item.exif}</span>}
        </div>
      </div>
    </div>
  );
}
