import { gsap, prefersReducedMotion } from './gsapSetup';

export function initManifestoAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'bottom 25%',
        scrub: 0.8,
      },
    });

    tl.fromTo(
      '.manifesto__line-1',
      { clipPath: 'inset(0 0 100% 0)', y: 28 },
      { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.3, stagger: 0.1 }
    )
      .fromTo(
        '.manifesto__line-2',
        { clipPath: 'inset(100% 0 0 0)', y: 32 },
        { clipPath: 'inset(0% 0 0 0)', y: 0, duration: 0.35 },
        0.22
      )
      .fromTo(
        '.manifesto__feeling',
        { scale: 1 },
        { scale: 1.12, color: '#B8895A', duration: 0.45 },
        0.35
      )
      .fromTo(
        '.manifesto__photo',
        { opacity: 0.12, scale: 1.05 },
        { opacity: 0.36, scale: 1, duration: 0.5 },
        0.25
      )
      .to(
        '.manifesto__inner',
        { opacity: 0.18, y: -30, duration: 0.3 },
        0.8
      );
  }, sectionRef);

  return () => ctx.revert();
}
