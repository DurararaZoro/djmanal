import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Events.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

interface EventsProps {
  onSelectEventFormat?: (formatTitle: string) => void;
}

export function Events({ onSelectEventFormat }: EventsProps) {
  const { events } = siteContent;

  const handleBookClick = (title: string) => {
    onSelectEventFormat?.(title);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'auto' });
  };

  return (
    <section id="events" className="section-shell events-section">
      <div className="site-container">
        <div className="section-meta">
          <span className="section-index">
            {events.index} // {events.eyebrow}
          </span>
          <span>6 CURATED FORMATS</span>
        </div>

        <div className="events-header">
          <h2 className="section-headline">
            EVERY CROWD HAS <em>a</em> RHYTHM.
          </h2>
          <p className="events-subtitle">{events.subtitle}</p>
        </div>

        <div className="events-bento">
          {events.items.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`event-panel event-panel--${item.layoutSpan}`}
              style={{ '--event-accent': item.accent } as React.CSSProperties}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.06,
                ease: revealEase,
              }}
            >
              <div className="event-panel__media">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="event-panel__image"
                />
                <div className="event-panel__scrim" aria-hidden="true" />
              </div>

              <div className="event-panel__content">
                <div className="event-panel__top">
                  <span className="event-panel__index">{item.index}</span>
                  <span className="event-panel__accent-bar" aria-hidden="true" />
                </div>

                <div className="event-panel__body">
                  <h3 className="event-panel__title">{item.title}</h3>
                  <p className="event-panel__tagline">{item.tagline}</p>
                  <p className="event-panel__desc">{item.description}</p>
                </div>

                <div className="event-panel__footer">
                  <button
                    type="button"
                    className="event-panel__cta"
                    onClick={() => handleBookClick(item.title)}
                  >
                    <span>BOOK {item.title.toUpperCase()}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}

          <motion.aside
            className="event-cta-block"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: revealEase }}
          >
            <span className="event-cta-block__eyebrow">CUSTOM CURATION</span>
            <h3 className="event-cta-block__title">
              PLANNING AN EVENT THAT DEMANDS THE FLOOR?
            </h3>
            <p className="event-cta-block__desc">
              Share your venue, crowd profile, and timing to lock in DJ MANAL for
              your upcoming night.
            </p>
            <a href="#contact" className="btn-primary event-cta-block__btn">
              <span>{events.ctaLabel}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
