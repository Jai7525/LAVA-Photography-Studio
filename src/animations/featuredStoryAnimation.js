import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapSetup';

export function initFeaturedStoryAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const mm = ScrollTrigger.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.featured-story__stage',
          start: 'top top',
          end: '+=160%',
          pin: true,
          anticipatePin: 1,
          scrub: 0.7,
        },
      });

      tl.to(
        '.featured-story__left',
        { xPercent: -105, duration: 0.65, ease: 'power2.inOut' },
        0
      )
        .to(
          '.featured-story__right',
          { xPercent: 105, duration: 0.65, ease: 'power2.inOut' },
          0
        )
        .fromTo(
          '.featured-story__couple',
          { scale: 1.06, opacity: 0.6 },
          { scale: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.featured-story__caption',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.35 },
          0.45
        );
    }, sectionRef);

    return () => ctx.revert();
  });

  return () => mm.revert();
}
