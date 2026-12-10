import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapSetup';
import './Intro.css';

export default function Intro({ onComplete }) {
  const overlayRef = useRef(null);
  const videoWrapRef = useRef(null);
  const logoRef = useRef(null);
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [isMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion] = useState(() => prefersReducedMotion());

  const finishIntro = useCallback((capturedFrame = null) => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('lava_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    onCompleteRef.current?.(capturedFrame);
  }, []);

  const captureAndFinish = useCallback(() => {
    if (completedRef.current) return;
    let capturedFrame = null;
    const v = videoRef.current;
    if (v && v.videoWidth > 0 && v.videoHeight > 0) {
      try {
        v.pause();
        const canvas = document.createElement('canvas');
        canvas.width = v.videoWidth;
        canvas.height = v.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
          capturedFrame = canvas.toDataURL('image/jpeg', 0.85);
        }
      } catch {
        // ignore canvas errors
      }
    }
    finishIntro(capturedFrame);
  }, [finishIntro]);

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    if (!v || !v.duration || Number.isNaN(v.duration)) return;
    if (v.duration - v.currentTime <= 1.0) {
      captureAndFinish();
    }
  }, [captureAndFinish]);

  // Lock scroll while intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      const timer = setTimeout(finishIntro, 2500);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Stage 01 — Video plays immediately; logo settles cleanly over it
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.0, delay: 0.4, ease: 'power3.out' }
      );
    }, overlayRef);

    const videoEl = videoRef.current;
    if (videoEl) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (err?.name !== 'AbortError') {
            setVideoFailed(true);
          }
        });
      }
    }

    // Safety fallback if video stalls
    const safetyTimer = setTimeout(() => {
      finishIntro();
    }, 10000);

    return () => {
      clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [finishIntro, reducedMotion]);

  const mp4Src = isMobile ? '/assets/intro-mobile.mp4' : '/assets/intro-desktop.mp4';
  const stillSrc = isMobile
    ? '/assets/intro-mobile-still.webp'
    : '/assets/intro-desktop-still.webp';

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      role="dialog"
      aria-label="LAVA Photography Studio Intro"
      aria-modal="true"
    >
      <div ref={videoWrapRef} className="intro-video-wrap">
        {videoFailed ? (
          <img
            src={stillSrc}
            alt="LAVA Photography Studio"
            className="intro-media"
          />
        ) : (
          <video
            ref={videoRef}
            className="intro-media"
            src={mp4Src}
            poster={stillSrc}
            muted
            playsInline
            autoPlay
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            onLoadedData={() => {
              const v = videoRef.current;
              if (v && v.paused) {
                const p = v.play();
                if (p && typeof p.catch === 'function') {
                  p.catch((err) => {
                    if (err?.name !== 'AbortError') setVideoFailed(true);
                  });
                }
              }
            }}
            onCanPlay={() => {
              const v = videoRef.current;
              if (v && v.paused) {
                const p = v.play();
                if (p && typeof p.catch === 'function') {
                  p.catch((err) => {
                    if (err?.name !== 'AbortError') setVideoFailed(true);
                  });
                }
              }
            }}
            onTimeUpdate={handleTimeUpdate}
            onEnded={captureAndFinish}
            onError={() => setVideoFailed(true)}
          />
        )}
        <div className="intro-scrim" aria-hidden="true" />
      </div>

      <div ref={logoRef} className="intro-logo-wrap" style={{ display: videoFailed ? 'flex' : 'none' }}>
        <img
          src="/assets/Lava_Logo.png"
          alt="LAVA Photography Studio"
          className="intro-logo"
        />
      </div>

      {videoFailed && (
        <button
          type="button"
          className="intro-skip"
          onClick={finishIntro}
          aria-label="Enter Studio"
        >
          ENTER STUDIO
        </button>
      )}
    </div>
  );
}
