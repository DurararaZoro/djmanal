import { Instagram, Mail, Phone } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer() {
  const { brand, navigation, contact, footer } = siteContent;

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <BrandLogo size="footer" />
            <span className="site-footer__tagline">{brand.tagline}</span>
          </div>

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
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__contacts">
            <a href={contact.phoneHref} className="site-footer__contact-link">
              <Phone size={15} aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>

            <a href={contact.emailHref} className="site-footer__contact-link">
              <Mail size={15} aria-hidden="true" />
              <span>{contact.emailDisplay}</span>
            </a>

            <a
              href={contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__contact-link"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>{contact.instagramHandle}</span>
            </a>
          </div>

          <span className="site-footer__copyright">{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
