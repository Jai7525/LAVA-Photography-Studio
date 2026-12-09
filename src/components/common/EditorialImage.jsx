import React from 'react';

/**
 * Renders a real photograph when `src` is provided, or a clearly identified
 * editorial placeholder frame when a project photograph is not yet supplied.
 */
export default function EditorialImage({
  src,
  alt,
  placeholderTitle,
  aspectLabel,
  className = '',
  imgClassName = '',
  priority = false,
  objectPosition = 'center center',
}) {
  if (!src) {
    return (
      <div
        className={`photo-placeholder ${className}`}
        role="img"
        aria-label={alt || placeholderTitle || 'Photography placeholder'}
      >
        <span className="photo-placeholder__tag">Asset Placeholder</span>
        <span className="photo-placeholder__label">{placeholderTitle || alt}</span>
        {aspectLabel && <span className="photo-placeholder__ratio">{aspectLabel}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`editorial-img ${imgClassName || className}`.trim()}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      style={{ objectPosition }}
    />
  );
}
