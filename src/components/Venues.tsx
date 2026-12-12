import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
        <h2 className="section-headline venues-headline">{venues.headline}</h2>

        <div className="venues-showcase">
          <div className="venues-list" role="list" aria-label="Venues">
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
                    <span className="venue-item__name">{venue.name}</span>
                  </button>

                  {isActive && (
                    <div className="venue-mobile-preview">
                      <img
                        src={venue.image}
                        alt={venue.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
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
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: revealEase }}
                >
                  <img
                    src={activeVenue.image}
                    alt={activeVenue.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="venues-preview-img"
                  />
                  <figcaption className="venues-preview-caption">
                    {activeVenue.name}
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
