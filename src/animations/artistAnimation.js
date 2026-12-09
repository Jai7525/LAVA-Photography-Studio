import { gsap, prefersReducedMotion } from './gsapSetup';

export function initArtistAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.fromTo(
      '.artist__portrait',
      { clipPath: 'inset(0 0 100% 0)', scale: 1.05 },
      {
        clipPath: 'inset(0 0 0% 0)',
        scale: 1,
        duration: 1.25,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(
      '.artist__animate-text',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.artist__copy',
          start: 'top 78%',
        },
      }
    );

    gsap.to('.artist__portrait-inner', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, sectionRef);

  return () => ctx.revert();
}
