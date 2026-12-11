import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Radio } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Genres.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Genres() {
  const { genres } = siteContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGenre = genres.items[activeIndex];

  const stepGenre = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + genres.items.length) % genres.items.length
    );
  };

  return (
    <section
      id="genres"
      className="section-shell genres-section"
      style={{ '--genre-accent': activeGenre.accent } as React.CSSProperties}
    >
      <div className="genres-ambient" aria-hidden="true" />

      <div className="site-container">
        <div className="section-meta">
          <span className="section-index">
            {genres.index} // {genres.eyebrow}
          </span>
          <span>10 MUSICAL LANGUAGES</span>
        </div>

        <div className="genres-header">
          <h2 className="section-headline">
            ONE ARTIST. <em>endless</em> SOUNDS.
          </h2>
          <p className="genres-subtitle">{genres.subtitle}</p>
        </div>

        <div className="genres-stage">
          <div className="genres-index-list" role="list" aria-label="Music genres">
            {genres.items.map((genre, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={genre.id} role="listitem" className="genre-row-wrap">
                  <button
                    type="button"
                    className={`genre-row ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                  >
                    <span className="genre-row__left">
                      <span className="genre-row__num">{genre.index}</span>
                      <span className="genre-row__name">{genre.name}</span>
                    </span>

                    <span className="genre-row__right">
                      <span className="genre-row__character">{genre.character}</span>
                      <span
                        className="genre-row__dot"
                        style={{ backgroundColor: genre.accent }}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  {isActive && (
                    <div className="genre-row__mobile-detail">
                      <span className="genre-mobile-bpm">{genre.bpmRange}</span>
                      <p>{genre.sonicSignature}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="genres-console" aria-live="polite">
            <div className="genres-console__top">
              <span className="genres-console__badge">
                <Radio size={14} aria-hidden="true" />
                <span>SONIC PROFILE // {activeGenre.index}</span>
              </span>
              <span className="genres-console__bpm">{activeGenre.bpmRange}</span>
            </div>

            <div className="genres-console__vinyl-wrap" aria-hidden="true">
              <div className="genres-vinyl-ring" />
              <div className="genres-vinyl-core">
                <span>{activeGenre.index}</span>
              </div>
              <div className="genres-eq">
                {activeGenre.bars.map((height, barIdx) => (
                  <span
                    key={barIdx}
                    className="genres-eq__bar"
                    style={{
                      height: `${height}%`,
                      transitionDelay: `${barIdx * 18}ms`,
                    }}
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGenre.id}
                className="genres-console__info"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: revealEase }}
              >
                <div className="genres-console__title">{activeGenre.name}</div>
                <div className="genres-console__character">
                  {activeGenre.character}
                </div>
                <p className="genres-console__desc">
                  {activeGenre.sonicSignature}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="genres-console__controls">
              <button
                type="button"
                className="genres-step-btn"
                onClick={() => stepGenre(-1)}
                aria-label="Previous genre"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>PREV</span>
              </button>
              <span className="genres-step-count">
                {activeGenre.index} / {String(genres.items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="genres-step-btn"
                onClick={() => stepGenre(1)}
                aria-label="Next genre"
              >
                <span>NEXT</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
