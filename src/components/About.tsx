import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import './About.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="section-shell about-section">
      <div className="site-container">
        <div className="section-meta">
          <span className="section-index">
            {about.index} // {about.eyebrow}
          </span>
          <span>OPEN-FORMAT CRAFT</span>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-visual-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: revealEase }}
          >
            <figure className="about-frame">
              <div className="about-frame__image-wrap">
                <img
                  src={about.image}
                  alt={about.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="about-frame__image"
                />
                <span className="about-frame__corner" aria-hidden="true" />
              </div>
              <figcaption className="about-frame__caption">
                <span>DJ MANAL — VISUAL PLACEHOLDER</span>
                <span>REPLACE WITH ARTIST PORTRAIT</span>
              </figcaption>
            </figure>
          </motion.div>

          <motion.div
            className="about-copy-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: revealEase }}
          >
            <h2 className="section-headline about-headline">
              THE ARTIST BEHIND <em>the</em> SOUND.
            </h2>

            <p className="about-lead">{about.lead}</p>

            <div className="about-body">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <dl className="about-pillars">
              {about.pillars.map((item) => (
                <div key={item.label} className="about-pillar">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <p className="about-editable-note">{about.editableNote}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
