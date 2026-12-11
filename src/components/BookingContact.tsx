import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Mail, Phone, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './BookingContact.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

interface BookingContactProps {
  preselectedFormat?: string;
}

export function BookingContact({ preselectedFormat }: BookingContactProps) {
  const { contact, events } = siteContent;
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [eventType, setEventType] = useState(
    preselectedFormat || events.items[0].title
  );
  const [eventDate, setEventDate] = useState('');
  const [venueCity, setVenueCity] = useState('');
  const [organizerName, setOrganizerName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (preselectedFormat) {
      setEventType(preselectedFormat);
    }
  }, [preselectedFormat]);

  const openBookingModal = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeBookingModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `DJ MANAL Booking Inquiry — ${eventType}${eventDate ? ` (${eventDate})` : ''}`
    );
    const body = encodeURIComponent(
      [
        `Organizer / Contact Name: ${organizerName || 'Not specified'}`,
        `Event Format: ${eventType}`,
        `Target Date: ${eventDate || 'TBD'}`,
        `Venue / Location: ${venueCity || 'TBD'}`,
        '',
        `Notes / Crowd Profile:`,
        notes || 'Please share availability and booking requirements.',
      ].join('\n')
    );

    window.location.href = `${contact.emailHref}?subject=${subject}&body=${body}`;
    closeBookingModal();
  };

  return (
    <section id="contact" className="section-shell contact-section">
      <div className="contact-glow" aria-hidden="true" />

      <div className="site-container">
        <div className="section-meta">
          <span className="section-index">
            {contact.index} // {contact.eyebrow}
          </span>
          <span>DIRECT REPRESENTATION</span>
        </div>

        <div className="contact-grid">
          <motion.div
            className="contact-pitch"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: revealEase }}
          >
            <h2 className="section-headline contact-headline">
              LET&apos;S MAKE THE NIGHT <em>unforgettable.</em>
            </h2>

            <p className="contact-subtitle">{contact.subtitle}</p>

            <div className="contact-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={openBookingModal}
              >
                <span>{contact.ctaPrimary}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>

              <a href={contact.phoneHref} className="btn-secondary">
                <Phone size={15} aria-hidden="true" />
                <span>CALL BOOKINGS</span>
              </a>
            </div>

            <p className="contact-placeholder-note">{contact.placeholderNotice}</p>
          </motion.div>

          <motion.div
            className="contact-ledger"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: revealEase }}
          >
            <a href={contact.phoneHref} className="contact-channel">
              <div className="contact-channel__left">
                <span className="contact-channel__label">
                  <Phone size={14} aria-hidden="true" />
                  <span>PHONE // CLICK TO CALL</span>
                </span>
                <span className="contact-channel__value">
                  {contact.phoneDisplay}
                </span>
              </div>
              <ArrowUpRight className="contact-channel__arrow" size={20} aria-hidden="true" />
            </a>

            <a href={contact.emailHref} className="contact-channel">
              <div className="contact-channel__left">
                <span className="contact-channel__label">
                  <Mail size={14} aria-hidden="true" />
                  <span>GMAIL // BOOKINGS &amp; PRESS</span>
                </span>
                <span className="contact-channel__value">
                  {contact.emailDisplay}
                </span>
              </div>
              <ArrowUpRight className="contact-channel__arrow" size={20} aria-hidden="true" />
            </a>

            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel__left">
                <span className="contact-channel__label">
                  <Instagram size={14} aria-hidden="true" />
                  <span>INSTAGRAM // OFFICIAL PROFILE</span>
                </span>
                <span className="contact-channel__value">
                  {contact.instagramHandle}
                </span>
              </div>
              <ArrowUpRight className="contact-channel__arrow" size={20} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="booking-dialog"
        aria-labelledby="booking-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeBookingModal();
        }}
      >
        <div className="booking-dialog__panel">
          <div className="booking-dialog__header">
            <div>
              <span className="booking-dialog__eyebrow">BOOKING BRIEF</span>
              <h2 id="booking-dialog-title" className="booking-dialog__title">
                BOOK DJ MANAL
              </h2>
            </div>
            <button
              type="button"
              className="booking-dialog__close"
              onClick={closeBookingModal}
              aria-label="Close booking form"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <form className="booking-form" onSubmit={handleInquirySubmit}>
            <div className="booking-field">
              <label htmlFor="booking-name">Your Name / Organization</label>
              <input
                id="booking-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="e.g., Club Management / Event Planner"
                value={organizerName}
                onChange={(e) => setOrganizerName(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="booking-field-row">
              <div className="booking-field">
                <label htmlFor="booking-format">Event Format</label>
                <select
                  id="booking-format"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                >
                  {events.items.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-field">
                <label htmlFor="booking-date">Preferred Date</label>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
            </div>

            <div className="booking-field">
              <label htmlFor="booking-venue">Venue / City</label>
              <input
                id="booking-venue"
                type="text"
                placeholder="Venue name and city"
                value={venueCity}
                onChange={(e) => setVenueCity(e.target.value)}
              />
            </div>

            <div className="booking-field">
              <label htmlFor="booking-notes">Crowd &amp; Set Notes</label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Share expected audience vibe, set duration, or sound requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="booking-form__actions">
              <button type="submit" className="btn-primary booking-form__submit">
                <span>COMPOSE EMAIL INQUIRY</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={closeBookingModal}
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </section>
  );
}
