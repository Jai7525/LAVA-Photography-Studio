import React, { useEffect, useRef } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initManifestoAnimation } from '../../animations/manifestoAnimation';
import './Manifesto.css';

export default function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    return initManifestoAnimation(sectionRef);
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="manifesto"
      aria-label="Brand Manifesto"
    >
      <div className="manifesto__photo" aria-hidden="true">
        <EditorialImage
          src={IMAGES.manifesto.src}
          alt={IMAGES.manifesto.alt}
          placeholderTitle={IMAGES.manifesto.placeholderTitle}
          aspectLabel={IMAGES.manifesto.aspectLabel}
          objectPosition={IMAGES.manifesto.objectPosition}
        />
      </div>

      <div className="manifesto__inner container">
        <p className="eyebrow eyebrow--bronze manifesto__eyebrow">Words &amp; Light</p>

        <h2 className="editorial-heading manifesto__statement">
          <span className="manifesto__line manifesto__line-1">
            We don&rsquo;t just capture weddings.
          </span>
          <span className="manifesto__line manifesto__line-2">
            We preserve the{' '}
            <em className="manifesto__feeling">feeling</em>.
          </span>
        </h2>
      </div>
    </section>
  );
}
