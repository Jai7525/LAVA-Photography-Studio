import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapSetup';

export function initHeroAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(
      '.hero__eyebrow',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.75 },
      0.15
    )
      .fromTo(
        '.hero__headline-line',
        { clipPath: 'inset(0 0 100% 0)', y: 28 },
        { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.15, stagger: 0.16 },
        0.3
      )
      .fromTo(
        '.hero__description, .hero__cta',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.14 },
        0.65
      )
      .fromTo(
        '.hero__scroll',
        { opacity: 0 },
        { opacity: 1, duration: 0.7 },
        0.95
      );

    const mm = ScrollTrigger.matchMedia();
    mm.add('(min-width: 768px)', () => {
      gsap.to('.hero__media', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }, sectionRef);

  return () => ctx.revert();
}
