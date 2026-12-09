import React, { useEffect, useRef } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initFeaturedStoryAnimation } from '../../animations/featuredStoryAnimation';
import './FeaturedStory.css';

export default function FeaturedStory() {
  const sectionRef = useRef(null);

  useEffect(() => {
    return initFeaturedStoryAnimation(sectionRef);
  }, []);

  return (
    <section
      id="featured-story"
      ref={sectionRef}
      className="featured-story"
      aria-label="Featured Story: Two Perspectives"
    >
      <div className="featured-story__intro container">
        <p className="eyebrow eyebrow--bronze">Featured Story</p>
        <h2 className="editorial-heading featured-story__title">
          Two perspectives. One unforgettable memory.
        </h2>
      </div>

      <div className="featured-story__stage">
        {/* Full-width couple photograph revealed behind */}
        <div className="featured-story__couple" data-cursor="view">
          <EditorialImage
            src={IMAGES.featuredStory.couple.src}
            alt={IMAGES.featuredStory.couple.alt}
            placeholderTitle={IMAGES.featuredStory.couple.placeholderTitle}
            aspectLabel={IMAGES.featuredStory.couple.aspectLabel}
            objectPosition={IMAGES.featuredStory.couple.objectPosition}
          />
          <div className="featured-story__couple-scrim" aria-hidden="true" />
        </div>

        {/* Split-screen panels */}
        <div className="featured-story__split">
          <div className="featured-story__panel featured-story__left" data-cursor="view">
            <EditorialImage
              src={IMAGES.featuredStory.bride.src}
              alt={IMAGES.featuredStory.bride.alt}
              placeholderTitle={IMAGES.featuredStory.bride.placeholderTitle}
              aspectLabel={IMAGES.featuredStory.bride.aspectLabel}
              objectPosition={IMAGES.featuredStory.bride.objectPosition}
            />
            <span className="featured-story__label eyebrow">HER MOMENT</span>
          </div>

          <div className="featured-story__panel featured-story__right" data-cursor="view">
            <EditorialImage
              src={IMAGES.featuredStory.groom.src}
              alt={IMAGES.featuredStory.groom.alt}
              placeholderTitle={IMAGES.featuredStory.groom.placeholderTitle}
              aspectLabel={IMAGES.featuredStory.groom.aspectLabel}
              objectPosition={IMAGES.featuredStory.groom.objectPosition}
            />
            <span className="featured-story__label eyebrow">HIS MOMENT</span>
          </div>
        </div>

        <p className="featured-story__caption">
          Two parallel mornings converging into a single, timeless frame.
        </p>
      </div>
    </section>
  );
}
