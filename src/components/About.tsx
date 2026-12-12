import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './About.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="section-shell about-section">
      <div className="site-container about-layout">
        <motion.figure
          className="about-visual"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: revealEase }}
        >
          <div className="about-frame">
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              decoding="async"
              className="about-frame__image"
            />
          </div>
        </motion.figure>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: revealEase }}
        >
          <h2 className="section-headline about-headline">{about.headline}</h2>

          <p className="about-body">{about.body}</p>

          <div className="about-cta">
            <a href="#contact" className="btn-primary">
              <span>BOOK DJ MANAL</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
