import React, { useEffect, useRef } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initEditorialGalleryAnimation } from '../../animations/editorialGalleryAnimation';
import './EditorialGallery.css';

export default function EditorialGallery({ onPreview }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    return initEditorialGalleryAnimation(sectionRef);
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="stories"
      aria-label="Selected Stories"
    >
      <div className="container">
        <header className="stories__header">
          <p className="eyebrow eyebrow--bronze">Selected Stories</p>
          <h2 className="editorial-heading stories__title">
            Every celebration holds a story of its own.
          </h2>
        </header>

        {/* Composition A: Large landscape + generous negative space */}
        <article className="story-comp-a">
          <div className="story-comp-a__frame" data-cursor="view">
            <EditorialImage
              src={IMAGES.stories.compA.src}
              alt={IMAGES.stories.compA.alt}
              placeholderTitle={IMAGES.stories.compA.placeholderTitle}
              aspectLabel={IMAGES.stories.compA.aspectLabel}
              objectPosition={IMAGES.stories.compA.objectPosition}
            />
          </div>
          <div className="story-comp-a__caption">
            <span className="eyebrow eyebrow--bronze">01 / Udaipur</span>
            <p className="story-comp-a__text">
              In the quiet hours before the vows, the light spoke first.
            </p>
            <span className="exif-caption">{IMAGES.stories.compA.exif}</span>
          </div>
        </article>

        {/* Composition B: Two offset portraits */}
        <article className="story-comp-b">
          <div className="story-comp-b__left" data-cursor="view">
            <EditorialImage
              src={IMAGES.stories.compBLeft.src}
              alt={IMAGES.stories.compBLeft.alt}
              placeholderTitle={IMAGES.stories.compBLeft.placeholderTitle}
              aspectLabel={IMAGES.stories.compBLeft.aspectLabel}
              objectPosition={IMAGES.stories.compBLeft.objectPosition}
            />
          </div>
          <div className="story-comp-b__right" data-cursor="view">
            <EditorialImage
              src={IMAGES.stories.compBRight.src}
              alt={IMAGES.stories.compBRight.alt}
              placeholderTitle={IMAGES.stories.compBRight.placeholderTitle}
              aspectLabel={IMAGES.stories.compBRight.aspectLabel}
              objectPosition={IMAGES.stories.compBRight.objectPosition}
            />
          </div>
          <div className="story-comp-b__label">
            <span className="eyebrow eyebrow--bronze">02 / Jaipur</span>
            <p>Unscripted glances between generations.</p>
            <span className="exif-caption">{IMAGES.stories.compBLeft.exif}</span>
          </div>
        </article>

        {/* Composition C: Large portrait + overlapping detail */}
        <article className="story-comp-c">
          <div className="story-comp-c__visual">
            <div className="story-comp-c__main" data-cursor="view">
              <EditorialImage
                src={IMAGES.stories.compCMain.src}
                alt={IMAGES.stories.compCMain.alt}
                placeholderTitle={IMAGES.stories.compCMain.placeholderTitle}
                aspectLabel={IMAGES.stories.compCMain.aspectLabel}
                objectPosition={IMAGES.stories.compCMain.objectPosition}
              />
            </div>
            <div className="story-comp-c__detail" data-cursor="view">
              <EditorialImage
                src={IMAGES.stories.compCDetail.src}
                alt={IMAGES.stories.compCDetail.alt}
                placeholderTitle={IMAGES.stories.compCDetail.placeholderTitle}
                aspectLabel={IMAGES.stories.compCDetail.aspectLabel}
                objectPosition={IMAGES.stories.compCDetail.objectPosition}
              />
            </div>
          </div>

          <div className="story-comp-c__copy">
            <span className="eyebrow eyebrow--bronze">03 / Goa</span>
            <h3 className="editorial-heading story-comp-c__heading">
              Crafted in stillness, remembered in motion.
            </h3>
            <p className="story-comp-c__desc">
              A study of texture, warmth, and the fleeting gestures that define a
              day.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
