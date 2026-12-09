import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapSetup';

export function initCollectionAnimation(sectionRef, onActiveChange) {
  if (!sectionRef.current || prefersReducedMotion()) return () => {};

  const mm = ScrollTrigger.matchMedia();

  mm.add('(min-width: 768px)', () => {
    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.collection__slide');
      if (slides.length < 2) return;

      gsap.set(slides, { opacity: 0, scale: 1.04 });
      gsap.set(slides[0], { opacity: 1, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.collection__pin',
          start: 'top top',
          end: `+=${slides.length * 65}%`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          onUpdate: (self) => {
            const idx = Math.min(
              slides.length - 1,
              Math.floor(self.progress * slides.length)
            );
            onActiveChange?.(idx, self.progress);
          },
        },
      });

      slides.forEach((slide, i) => {
        if (i === 0) return;
        const prev = slides[i - 1];
        tl.to(prev, { opacity: 0, scale: 0.97, duration: 0.4 }, i - 0.5).fromTo(
          slide,
          { opacity: 0, scale: 1.06 },
          { opacity: 1, scale: 1, duration: 0.5 },
          i - 0.5
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  mm.add('(max-width: 767px)', () => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.collection__mobile-card');
      cards.forEach((card) => {
        const frame = card.querySelector('.collection__mobile-frame');
        const meta = card.querySelector('.collection__mobile-meta');
        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(10% 0 0 0)', scale: 1.04 },
            {
              clipPath: 'inset(0% 0 0 0)',
              scale: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
              },
            }
          );
        }
        if (meta) {
          gsap.fromTo(
            meta,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              delay: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return () => mm.revert();
}
