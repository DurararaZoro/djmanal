import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Disc3 } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Hero.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <motion.img
          src={siteContent.hero.image}
          alt=""
          className="hero__image"
          fetchPriority="high"
          decoding="async"
          initial={{ scale: 1.09, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: revealEase }}
        />
        <div className="hero__scrim" />
        <div className="hero__ambient-glow" />
      </div>

      <div className="site-container hero__content">
        <motion.div
          className="hero__topbar"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: revealEase }}
        >
          <span className="hero__kicker">
            <Disc3 size={15} className="hero__disc-icon" aria-hidden="true" />
            <span>{siteContent.brand.subHeadline}</span>
          </span>
          <span className="placeholder-tag">{siteContent.hero.placeholderNote}</span>
        </motion.div>

        <div className="hero__center">
          <div className="hero__headline-mask">
            <motion.h1
              className="hero__title"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: revealEase }}
            >
              BEYOND
              <br />
              THE <span className="hero__title-accent">BEAT.</span>
            </motion.h1>
          </div>

          <motion.div
            className="hero__grid-lower"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: revealEase }}
          >
            <p className="hero__description">
              &ldquo;{siteContent.brand.description}&rdquo;
            </p>

            <div className="hero__actions">
              <a href="#genres" className="btn-primary">
                <span>{siteContent.hero.primaryCta}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary">
                <span>{siteContent.hero.secondaryCta}</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero__bottom-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
        >
          <ul className="hero__pillars" aria-label="Core artistic pillars">
            {siteContent.brand.pillars.map((pillar, i) => (
              <li key={pillar} className="hero__pillar">
                <span className="hero__pillar-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <a href="#about" className="hero__scroll-indicator">
            <span>SCROLL</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
