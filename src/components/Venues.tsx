import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Venues.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Venues() {
  const { venues } = siteContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const activeVenue = venues.items[activeIdx];

  return (
    <section id="experience" className="section-shell venues-section">
      <div className="site-container">
        <div className="section-meta">
          <span className="section-index">
            {venues.index} // {venues.eyebrow}
          </span>
          <span>SELECTED SPACES</span>
        </div>

        <div className="venues-header">
          <h2 className="section-headline">
            THE PLACES. THE ENERGY. <em>the</em> MEMORIES.
          </h2>
          <p className="venues-subtitle">{venues.subtitle}</p>
        </div>

        <div className="venues-showcase">
          <div className="venues-list" role="list" aria-label="Featured venues">
            {venues.items.map((venue, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div key={venue.id} role="listitem" className="venue-item-wrap">
                  <button
                    type="button"
                    className={`venue-item ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                  >
                    <div className="venue-item__head">
                      <span className="venue-item__num">{venue.index}</span>
                      <span className="venue-item__name">{venue.name}</span>
                    </div>

                    <div className="venue-item__meta">
                      {venue.location ? (
                        <span className="venue-item__location">
                          <MapPin size={14} aria-hidden="true" />
                          <span>{venue.location}</span>
                        </span>
                      ) : (
                        <span className="venue-item__env">{venue.environment}</span>
                      )}
                    </div>
                  </button>

                  {isActive && (
                    <div className="venue-mobile-preview">
                      <img
                        src={venue.image}
                        alt={venue.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="venue-mobile-preview__env">
                        {venue.environment}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="venues-preview-col">
            <div className="venues-preview-frame">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeVenue.id}
                  className="venues-preview-figure"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: revealEase }}
                >
                  <img
                    src={activeVenue.image}
                    alt={activeVenue.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="venues-preview-img"
                  />
                  <div className="venues-preview-scrim" aria-hidden="true" />
                  <figcaption className="venues-preview-caption">
                    <div className="venues-preview-caption__top">
                      <span>{activeVenue.index} // VENUE ATMOSPHERE</span>
                      <span className="placeholder-tag">PLACEHOLDER VISUAL</span>
                    </div>
                    <div className="venues-preview-caption__title">
                      {activeVenue.name}
                      {activeVenue.location ? `, ${activeVenue.location}` : ''}
                    </div>
                    <div className="venues-preview-caption__sub">
                      {activeVenue.environment}
                    </div>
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
