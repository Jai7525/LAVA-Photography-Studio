import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapSetup';

export function initBehindLensAnimation(sectionRef, videoRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const mm = ScrollTrigger.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const ctx = gsap.context(() => {
      const video = videoRef.current;
      if (!video) return;

      ScrollTrigger.create({
        trigger: '.behind__stage',
        start: 'top top',
        end: '+=130%',
        pin: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          if (video.duration && !Number.isNaN(video.duration)) {
            video.currentTime = self.progress * video.duration;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return () => mm.revert();
}
