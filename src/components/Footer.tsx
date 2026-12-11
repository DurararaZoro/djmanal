import { ArrowUp, Instagram, Mail } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Footer.css';

export function Footer() {
  const { brand, navigation, contact, footer } = siteContent;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <span className="site-footer__wordmark">{brand.name}</span>
            <span className="site-footer__role">{brand.subHeadline}</span>
          </div>

          <button
            type="button"
            className="site-footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="site-footer__middle">
          <nav aria-label="Footer">
            <ul className="site-footer__nav">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__socials">
            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social-link"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>INSTAGRAM</span>
            </a>
            <a href={contact.emailHref} className="site-footer__social-link">
              <Mail size={15} aria-hidden="true" />
              <span>BOOKING INQUIRIES</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>{footer.copyright}</span>
          <span className="site-footer__tagline">{footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
