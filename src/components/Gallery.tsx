import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Gallery.css';

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Gallery() {
  const { gallery } = siteContent;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openPhoto = (index: number) => {
    setSelectedIdx(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedIdx(null);
  };

  const stepPhoto = (delta: number) => {
    setSelectedIdx((prev) => {
      if (prev === null) return 0;
      return (prev + delta + gallery.photos.length) % gallery.photos.length;
    });
  };

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPhoto(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPhoto(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeLightbox();
    }
  };

  const activePhoto =
    selectedIdx !== null ? gallery.photos[selectedIdx] : gallery.photos[0];

  return (
    <section id="gallery" className="section-shell gallery-section">
      <div className="site-container">
        <h2 className="section-headline gallery-headline">{gallery.headline}</h2>

        <div className="gallery-grid">
          {gallery.photos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              className={`gallery-tile gallery-tile--${photo.orientation}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: revealEase,
              }}
            >
              <button
                type="button"
                className="gallery-tile__trigger"
                onClick={() => openPhoto(idx)}
                aria-label={`View image: ${photo.title}`}
              >
                <div className="gallery-tile__media">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="gallery-tile__img"
                  />
                </div>
                <div className="gallery-tile__bar">
                  <span className="gallery-tile__title">{photo.title}</span>
                  <span className="gallery-tile__expand" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby="lightbox-title"
        onClose={() => setSelectedIdx(null)}
        onClick={handleBackdropClick}
      >
        <div className="gallery-lightbox__frame">
          <div className="gallery-lightbox__bar">
            <div className="gallery-lightbox__meta">
              <span className="gallery-lightbox__counter">
                {selectedIdx !== null ? selectedIdx + 1 : 1} /{' '}
                {gallery.photos.length}
              </span>
              <span id="lightbox-title" className="gallery-lightbox__title">
                {activePhoto.title}
              </span>
            </div>

            <button
              type="button"
              className="gallery-lightbox__close"
              onClick={closeLightbox}
              aria-label="Close fullscreen image viewer"
              autoFocus
            >
              <span>Close</span>
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="gallery-lightbox__stage">
            {selectedIdx !== null && (
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="gallery-lightbox__img"
              />
            )}
          </div>

          <div className="gallery-lightbox__footer">
            <p className="gallery-lightbox__caption">{activePhoto.caption}</p>
            <div className="gallery-lightbox__nav">
              <button
                type="button"
                className="gallery-lightbox__nav-btn"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous gallery image"
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className="gallery-lightbox__nav-btn"
                onClick={() => stepPhoto(1)}
                aria-label="Next gallery image"
              >
                <span>Next</span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
