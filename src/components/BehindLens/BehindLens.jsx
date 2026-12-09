import React, { useEffect, useRef, useState } from 'react';
import { initBehindLensAnimation } from '../../animations/behindLensAnimation';
import './BehindLens.css';

export default function BehindLens() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return initBehindLensAnimation(sectionRef, videoRef);
  }, []);

  const toggleMobilePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="behind"
      ref={sectionRef}
      className="behind"
      aria-label="Behind the Lens"
    >
      <div className="behind__stage">
        <div className="behind__header container">
          <p className="eyebrow eyebrow--bronze">Behind the Lens</p>
          <h2 className="editorial-heading behind__title">
            Quiet direction. <em>Chosen light.</em>
          </h2>
        </div>

        <div className="behind__frame container">
          <div className="behind__video-wrap" data-cursor="view">
            <video
              ref={videoRef}
              className="behind__video"
              src="/assets/intro-desktop.mp4"
              poster="/assets/intro-desktop-still.webp"
              muted
              playsInline
              preload="metadata"
              loop
            />
            <button
              type="button"
              className="behind__mobile-play"
              onClick={toggleMobilePlay}
              aria-label={playing ? 'Pause film' : 'Play film'}
            >
              {playing ? 'PAUSE' : 'PLAY FILM'}
            </button>
          </div>
        </div>

        <div className="behind__rail container">
          <span className="exif-caption">01 / CHOSEN LIGHT</span>
          <span className="exif-caption">02 / QUIET DIRECTION</span>
          <span className="exif-caption">03 / EDITED SLOWLY</span>
        </div>
      </div>
    </section>
  );
}
