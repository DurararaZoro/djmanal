import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Events.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

interface EventsProps {
  onSelectEventFormat?: (formatTitle: string) => void;
}

export function Events({ onSelectEventFormat }: EventsProps) {
  const { events } = siteContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const activeEvent = events.items[activeIdx];

  const handleBookClick = (title: string) => {
    onSelectEventFormat?.(title);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'auto' });
  };

  return (
    <section id="events" className="section-shell events-section">
      <div className="site-container">
        <div className="events-top">
          <h2 className="section-headline events-headline">{events.headline}</h2>
          <a href="#contact" className="btn-primary">
            <span>{events.ctaLabel}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="events-layout">
          <div className="events-list" role="list" aria-label="Event formats">
            {events.items.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={item.id}
                  role="listitem"
                  className={`event-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <button
                    type="button"
                    className="event-row__trigger"
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                  >
                    <h3 className="event-row__title">{item.title}</h3>
                    <p className="event-row__desc">{item.description}</p>
                  </button>

                  <button
                    type="button"
                    className="event-row__book"
                    onClick={() => handleBookClick(item.title)}
                    aria-label={`Book DJ MANAL for ${item.title}`}
                  >
                    <span>Book</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="events-visual-col">
            <div className="events-visual-frame">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeEvent.id}
                  className="events-visual-figure"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: revealEase }}
                >
                  <img
                    src={activeEvent.image}
                    alt={activeEvent.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="events-visual-img"
                  />
                  <figcaption className="events-visual-caption">
                    <span>{activeEvent.title}</span>
                    <button
                      type="button"
                      className="events-visual-cta"
                      onClick={() => handleBookClick(activeEvent.title)}
                    >
                      <span>Inquire</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
