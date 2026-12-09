import { gsap, prefersReducedMotion } from './gsapSetup';

export function initEditorialGalleryAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    // Composition A: Horizontal clip reveal + subtle scale
    gsap.fromTo(
      '.story-comp-a__frame',
      { clipPath: 'inset(0 100% 0 0)', scale: 1.06 },
      {
        clipPath: 'inset(0 0% 0 0)',
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-comp-a',
          start: 'top 78%',
        },
      }
    );

    gsap.fromTo(
      '.story-comp-a__caption > *',
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.story-comp-a',
          start: 'top 72%',
        },
      }
    );

    // Composition B: Staggered vertical clip + opposite parallax
    gsap.fromTo(
      '.story-comp-b__left',
      { clipPath: 'inset(100% 0 0 0)', y: 40 },
      {
        clipPath: 'inset(0% 0 0 0)',
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-comp-b',
          start: 'top 78%',
        },
      }
    );

    gsap.fromTo(
      '.story-comp-b__right',
      { clipPath: 'inset(0 0 100% 0)', y: -30 },
      {
        clipPath: 'inset(0 0 0% 0)',
        y: 0,
        duration: 1.15,
        delay: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-comp-b',
          start: 'top 78%',
        },
      }
    );

    // Composition C: Large portrait + overlapping detail
    gsap.fromTo(
      '.story-comp-c__main',
      { clipPath: 'inset(0 0 0 100%)', scale: 1.05 },
      {
        clipPath: 'inset(0 0 0 0%)',
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-comp-c',
          start: 'top 78%',
        },
      }
    );

    gsap.fromTo(
      '.story-comp-c__detail',
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.0,
        delay: 0.45,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-comp-c',
          start: 'top 74%',
        },
      }
    );

    gsap.fromTo(
      '.story-comp-c__copy > *',
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.story-comp-c',
          start: 'top 72%',
        },
      }
    );
  }, sectionRef);

  return () => ctx.revert();
}
