import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Genres } from './components/Genres';
import { Venues } from './components/Venues';
import { Events } from './components/Events';
import { Gallery } from './components/Gallery';
import { BookingContact } from './components/BookingContact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedEventFormat, setSelectedEventFormat] = useState<string | undefined>(
    undefined
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Genres />
        <Venues />
        <Events onSelectEventFormat={setSelectedEventFormat} />
        <Gallery />
        <BookingContact preselectedFormat={selectedEventFormat} />
      </main>

      <Footer />
    </MotionConfig>
  );
}
