import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Hero.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { brand, hero } = siteContent;

  return (
    <section id="home" className="hero">
      <div className="hero__ambient" aria-hidden="true" />

      <div className="site-container hero__layout">
        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: revealEase }}
        >
          <p className="hero__identity">
            <span className="hero__artist">{brand.name}</span>
            <span className="hero__sep" aria-hidden="true">
              /
            </span>
            <span className="hero__role">{brand.role}</span>
          </p>

          <h1 className="hero__title">
            BEYOND
            <br />
            THE <span className="hero__title-accent">BEAT.</span>
          </h1>

          <p className="hero__description">{brand.description}</p>

          <div className="hero__actions">
            <a href="#contact" className="btn-primary">
              <span>{hero.primaryCta}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="#experience" className="btn-secondary">
              <span>{hero.secondaryCta}</span>
            </a>
          </div>
        </motion.div>

        <motion.figure
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: revealEase }}
        >
          <div className="hero__artwork-frame">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="hero__artwork"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
