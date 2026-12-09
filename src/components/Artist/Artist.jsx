import React, { useEffect, useRef } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initArtistAnimation } from '../../animations/artistAnimation';
import './Artist.css';

export default function Artist() {
  const sectionRef = useRef(null);

  useEffect(() => {
    return initArtistAnimation(sectionRef);
  }, []);

  return (
    <section
      id="artist"
      ref={sectionRef}
      className="artist"
      aria-label="The Artist"
    >
      <div className="artist__grid container">
        <div className="artist__portrait">
          <div className="artist__portrait-inner">
            <EditorialImage
              src={IMAGES.artist.src}
              alt={IMAGES.artist.alt}
              placeholderTitle={IMAGES.artist.placeholderTitle}
              aspectLabel={IMAGES.artist.aspectLabel}
              objectPosition={IMAGES.artist.objectPosition}
            />
          </div>
        </div>

        <div className="artist__copy">
          <p className="eyebrow eyebrow--bronze artist__animate-text">
            The Artist
          </p>

          <h2 className="editorial-heading artist__heading artist__animate-text">
            Behind every frame is a feeling worth remembering.
          </h2>

          <p className="artist__paragraph artist__animate-text">
            We believe the most meaningful photographs are the ones that bring
            you back to how a moment felt. Our approach combines artistic vision
            with an honest appreciation for real emotions.
          </p>

          <div className="artist__signature artist__animate-text">
            <span className="hairline--bronze" aria-hidden="true" />
            <span className="eyebrow">LAVA — Photography Studio</span>
          </div>
        </div>
      </div>
    </section>
  );
}
