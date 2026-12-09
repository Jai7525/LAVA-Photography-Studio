import React, { useEffect, useState, useCallback, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapSetup';
import './Navigation.css';

const NAV_LINKS = [
  { label: 'HOME', href: '#hero' },
  { label: 'STORIES', href: '#stories' },
  { label: 'COLLECTION', href: '#collection' },
  { label: 'ABOUT', href: '#artist' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navigation({ ready = true }) {
  const navRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');

  useEffect(() => {
    if (!ready || !navRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.site-nav__brand, .site-nav__list li, .site-nav__toggle',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power4.out',
        }
      );
    }, navRef);
    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'stories', 'collection', 'artist', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header ref={navRef} className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
        <div className="site-nav__inner container">
          <a href="#hero" className="site-nav__brand" aria-label="LAVA Photography Studio Home">
            <img
              src="/assets/Lava_Logo.png"
              alt="LAVA"
              className="site-nav__logo"
            />
          </a>

          <nav className="site-nav__desktop" aria-label="Primary">
            <ul className="site-nav__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`site-nav__link ${activeHref === link.href ? 'site-nav__link--active' : ''}`}
                    aria-current={activeHref === link.href ? 'true' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggleBtnRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="site-nav__toggle-label">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-overlay"
        className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav__header container">
          <img src="/assets/Lava_Logo.png" alt="LAVA" className="site-nav__logo" />
          <button
            ref={toggleBtnRef}
            type="button"
            className="site-nav__toggle"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <span className="site-nav__toggle-label">CLOSE</span>
          </button>
        </div>

        <nav className="mobile-nav__body" aria-label="Mobile Primary">
          <ul className="mobile-nav__list">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href} className="mobile-nav__item">
                <a
                  href={link.href}
                  className="mobile-nav__link"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span className="mobile-nav__num">0{index + 1}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-nav__footer container">
          <span className="eyebrow">LAVA — Photography Studio</span>
        </div>
      </div>
    </>
  );
}
