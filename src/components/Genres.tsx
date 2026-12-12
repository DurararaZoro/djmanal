import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import './Genres.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Genres() {
  const { genres } = siteContent;

  return (
    <section id="music" className="section-shell genres-section">
      <div className="genres-ambient" aria-hidden="true" />

      <div className="site-container genres-layout">
        <motion.div
          className="genres-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: revealEase }}
        >
          <h2 className="section-headline genres-headline">{genres.headline}</h2>

          <ul className="genres-list" aria-label="Music genres">
            {genres.items.map((genre) => (
              <li key={genre.id} className="genres-list__item">
                <span className="genres-list__name">{genre.name}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.figure
          className="genres-visual"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: revealEase }}
        >
          <div className="genres-frame">
            <img
              src={genres.image}
              alt={genres.imageAlt}
              loading="lazy"
              decoding="async"
              className="genres-frame__image"
            />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
