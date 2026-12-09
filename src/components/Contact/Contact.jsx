import React, { useEffect, useRef, useState } from 'react';
import EditorialImage from '../common/EditorialImage';
import { IMAGES } from '../../data/images';
import { initContactAnimation } from '../../animations/contactAnimation';
import './Contact.css';

export default function Contact() {
  const sectionRef = useRef(null);
  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    session: 'Wedding',
    date: '',
    city: '',
    details: '',
  });

  useEffect(() => {
    return initContactAnimation(sectionRef);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '910000000000';
    const text = [
      `Hello LAVA Studio,`,
      `Name: ${formData.name}`,
      `Session: ${formData.session}`,
      formData.date ? `Date: ${formData.date}` : null,
      formData.city ? `City / Venue: ${formData.city}` : null,
      formData.details ? `Story: ${formData.details}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="contact"
      aria-label="Contact: The Closing Frame"
    >
      <div className="contact__closing-frame" aria-hidden="true">
        <EditorialImage
          src={IMAGES.contact.src}
          alt={IMAGES.contact.alt}
          placeholderTitle={IMAGES.contact.placeholderTitle}
          aspectLabel={IMAGES.contact.aspectLabel}
          objectPosition={IMAGES.contact.objectPosition}
        />
      </div>

      <div className="contact__content container">
        <img
          src="/assets/Lava_Logo.png"
          alt="LAVA Photography Studio"
          className="contact__logo"
        />

        <h2 className="editorial-heading contact__headline">
          Your story deserves to be remembered.
        </h2>

        <p className="contact__support">
          Let&rsquo;s create something timeless together.
        </p>

        <button
          type="button"
          className="contact__cta"
          data-cursor="book"
          aria-expanded={formOpen}
          onClick={() => {
            setFormOpen((prev) => !prev);
            setSubmitted(false);
          }}
        >
          {formOpen ? 'CLOSE ENQUIRY' : 'ENQUIRE NOW'}
        </button>

        {formOpen && (
          <div className="contact__drawer">
            {submitted ? (
              <p className="contact__success">
                Thank you. Your enquiry has been noted—connect your preferred
                form endpoint or email handler to receive submissions directly.
              </p>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label htmlFor="enquiry-name" className="eyebrow">
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="enquiry-session" className="eyebrow">
                    Session Type
                  </label>
                  <select
                    id="enquiry-session"
                    value={formData.session}
                    onChange={(e) => setFormData({ ...formData, session: e.target.value })}
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Pre-wedding">Pre-wedding</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Events">Events</option>
                    <option value="Fashion">Fashion</option>
                  </select>
                </div>
                <div className="contact__field">
                  <label htmlFor="enquiry-date" className="eyebrow">
                    Preferred Date
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="enquiry-city" className="eyebrow">
                    City / Venue
                  </label>
                  <input
                    id="enquiry-city"
                    type="text"
                    placeholder="e.g. Udaipur, Chennai"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div className="contact__field contact__field--full">
                  <label htmlFor="enquiry-story" className="eyebrow">
                    Celebration Details
                  </label>
                  <textarea
                    id="enquiry-story"
                    rows={3}
                    placeholder="Tell us about your celebration..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  />
                </div>
                <button type="submit" className="contact__submit">
                  SEND ON WHATSAPP
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
