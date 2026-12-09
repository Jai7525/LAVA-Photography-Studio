import React, { useEffect, useRef, useState } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initCollectionAnimation } from '../../animations/collectionAnimation';
import './Collection.css';

const COLLECTION_ITEMS = IMAGES.collection;

export default function Collection({ onPreview }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return initCollectionAnimation(sectionRef, (idx, prog) => {
      setActiveIndex(idx);
      setProgress(prog);
    });
  }, []);

  const current = COLLECTION_ITEMS[activeIndex] || COLLECTION_ITEMS[0];

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="collection"
      aria-label="The Collection"
    >
      <div className="collection__pin">
        <div className="collection__header container">
          <div>
            <p className="eyebrow eyebrow--bronze">Exhibition</p>
            <h2 className="editorial-heading collection__title">The Collection</h2>
          </div>
          <p className="collection__desc">
            A curated sequence of frames held in stillness—each one a chapter of
            light, gesture, and emotion.
          </p>
        </div>

        {/* Desktop pinned stage */}
        <div className="collection__stage container">
          <div className="collection__viewport" data-cursor="view">
            {COLLECTION_ITEMS.map((item) => (
              <div key={item.id} className="collection__slide">
                <EditorialImage
                  src={item.src}
                  alt={item.alt || item.title}
                  placeholderTitle={`Collection ${item.id} — ${item.title}`}
                  aspectLabel={item.aspectLabel}
                  objectPosition={item.objectPosition}
                />
              </div>
            ))}
          </div>

          <div className="collection__meta">
            <span className="collection__number">{current.id}</span>
            <div className="collection__caption-wrap">
              <p className="collection__item-title">{current.title}</p>
              <p className="collection__item-caption">{current.caption}</p>
            </div>
            <div className="collection__progress" aria-hidden="true">
              <div
                className="collection__progress-bar"
                style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
              />
            </div>
          </div>
        </div>

        {/* Mobile stacked gallery */}
        <div className="collection__mobile container">
          {COLLECTION_ITEMS.map((item) => (
            <article key={item.id} className="collection__mobile-card">
              <div className="collection__mobile-frame">
                <EditorialImage
                  src={item.src}
                  alt={item.alt || item.title}
                  placeholderTitle={`Collection ${item.id} — ${item.title}`}
                  aspectLabel={item.aspectLabel}
                  objectPosition={item.objectPosition}
                />
              </div>
              <div className="collection__mobile-meta">
                <span className="eyebrow eyebrow--bronze">{item.id}</span>
                <h3 className="collection__item-title">{item.title}</h3>
                <p className="collection__item-caption">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
