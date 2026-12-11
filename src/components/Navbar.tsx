import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteContent.navigation.map((item) => item.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const handleMobileNavClick = (href: string) => {
    closeDrawer();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'auto' });
    }
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeDrawer();
    }
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-container site-header__inner">
          <a href="#home" className="brand-lockup" aria-label="DJ MANAL home">
            <span className="brand-lockup__mark" aria-hidden="true">
              <span className="brand-lockup__dot" />
            </span>
            <span className="brand-lockup__text">{siteContent.brand.name}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="desktop-nav__list">
              {siteContent.navigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`desktop-nav__link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a href="#contact" className="header-booking-btn">
              <span>BOOKING</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={20} aria-hidden="true" />
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={handleDialogClick}
      >
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__top">
            <span className="mobile-drawer__brand">{siteContent.brand.name}</span>
            <button
              type="button"
              className="mobile-drawer__close"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={22} aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile sections">
            <ul>
              {siteContent.navigation.map((item, idx) => (
                <li key={item.href} className="mobile-drawer__item">
                  <a
                    href={item.href}
                    className="mobile-drawer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleMobileNavClick(item.href);
                    }}
                  >
                    <span className="mobile-drawer__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-drawer__label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href="#contact"
              className="btn-primary mobile-drawer__cta"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick('#contact');
              }}
            >
              <span>BOOK DJ MANAL</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="mobile-drawer__meta">
              <span>{siteContent.brand.subHeadline}</span>
              <span>{siteContent.footer.tagline}</span>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
