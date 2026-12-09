import React, { useEffect, useRef } from 'react';
import { IMAGES } from '../../data/images';
import { initHeroAnimation } from '../../animations/heroAnimation';
import './Hero.css';

export default function Hero({ ready = true, overrideSrc = null }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!ready) return;
    return initHeroAnimation(sectionRef);
  }, [ready]);

  return (
    <section id="hero" ref={sectionRef} className="hero" aria-label="Opening Spread">
      <div className="hero__backdrop">
        {overrideSrc ? (
          <img
            src={overrideSrc}
            alt={IMAGES.hero.alt}
            className="hero__media"
            loading="eager"
            decoding="sync"
          />
        ) : (
          <picture>
            <source media="(max-width: 767px)" srcSet={IMAGES.brand.mobileStill} />
            <img
              src={IMAGES.hero.src}
              alt={IMAGES.hero.alt}
              className="hero__media"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
          </picture>
        )}
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__content container">
        <div className="hero__text-block">
          <p className="exif-caption hero__eyebrow">PHOTOGRAPHY STUDIO</p>

          <h1 className="editorial-heading hero__headline">
            <span className="hero__headline-line">WE FRAME</span>
            <span className="hero__headline-line">WHAT MATTERS.</span>
          </h1>

          <p className="hero__description">
            Every moment has a story. We make it last forever.
          </p>

          <a href="#stories" className="hero__cta" data-cursor="book">
            <span>EXPLORE OUR WORK</span>
            <span className="hero__cta-line" aria-hidden="true" />
          </a>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span className="exif-caption">SCROLL</span>
          <span className="hero__scroll-bar" />
        </div>
      </div>
    </section>
  );
}
