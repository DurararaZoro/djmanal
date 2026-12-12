import { siteContent } from '../data/siteContent';
import './BrandLogo.css';

interface BrandLogoProps {
  size?: 'nav' | 'hero' | 'footer';
  decorative?: boolean;
}

export function BrandLogo({ size = 'nav', decorative = false }: BrandLogoProps) {
  return (
    <span className={`brand-wordmark brand-wordmark--${size}`}>
      <img
        src={siteContent.brand.logo}
        alt={decorative ? '' : siteContent.brand.name}
        aria-hidden={decorative || undefined}
        className="brand-wordmark__img"
        decoding="async"
      />
    </span>
  );
}
