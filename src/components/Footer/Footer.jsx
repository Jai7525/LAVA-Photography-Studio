import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img
              src="/assets/Lava_Logo.png"
              alt="LAVA"
              className="footer__logo"
            />
            <p className="eyebrow">Photography Studio</p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <a href="#hero">HOME</a>
            <a href="#stories">STORIES</a>
            <a href="#collection">COLLECTION</a>
            <a href="#artist">ABOUT</a>
            <a href="#contact">CONTACT</a>
          </nav>

          <div className="footer__placeholders">
            <p className="eyebrow eyebrow--bronze">Studio Details (Editable)</p>
            <p className="footer__meta">Instagram: @lava.studio.placeholder</p>
            <p className="footer__meta">Email: studio@lava-placeholder.com</p>
            <p className="footer__meta">Phone: +00 00000 00000</p>
          </div>
        </div>

        <div className="hairline" />

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} LAVA Photography Studio. Concept project by Ranjini. Studio, names and imagery are fictional.
          </p>
          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
