import { gsap, prefersReducedMotion } from './gsapSetup';

export function initContactAnimation(sectionRef) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'center center',
        scrub: 0.7,
      },
    });

    tl.fromTo(
      '.contact__closing-frame',
      { scale: 1.06, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
      {
        scale: 1,
        clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 18%)',
        duration: 0.7,
        ease: 'power2.inOut',
      }
    )
      .fromTo(
        '.contact__logo',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.35 },
        0.35
      )
      .fromTo(
        '.contact__headline, .contact__support, .contact__cta',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
        0.45
      );
  }, sectionRef);

  return () => ctx.revert();
}
