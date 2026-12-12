export interface NavItem {
  label: string;
  href: string;
}

export interface GenreItem {
  id: string;
  name: string;
}

export interface VenueItem {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
}

export interface EventFormatItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  orientation: 'landscape' | 'portrait' | 'square';
}

export const siteContent = {
  brand: {
    name: 'DJ MANAL',
    role: 'OPEN-FORMAT DJ',
    tagline: 'BEYOND THE BEAT.',
    description:
      'Creating unforgettable musical experiences through rhythm, energy, and sound.',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Music', href: '#music' },
    { label: 'Experience', href: '#experience' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],

  hero: {
    image: '/images/manalfront.jpg',
    imageAlt:
      'DJ MANAL official promotional artwork featuring BEYOND THE BEAT branding and live performance visuals',
    primaryCta: 'BOOK DJ MANAL',
    secondaryCta: 'EXPLORE EXPERIENCE',
  },

  about: {
    headline: 'THE ARTIST BEHIND THE SOUND.',
    body: 'DJ MANAL brings versatility, rhythm, and energy to every performance. With an open-format approach spanning multiple musical styles, every set is shaped around the crowd, the atmosphere, and the moment.',
    image: '/images/DJ_MANAL_statue_dj_enhanced.jpg',
    imageAlt:
      'DJ MANAL performing live at the decks in front of a monumental decorative sculpture',
  },

  genres: {
    headline: 'ONE ARTIST. ENDLESS SOUNDS.',
    image: '/images/Neon%20DJ%20Console%20with%20Headphones.jpg',
    imageAlt:
      'DJ console with Pioneer decks, headphones, and DJ MANAL screen under neon purple and orange lighting',
    items: [
      { id: 'bollywood', name: 'Bollywood' },
      { id: 'commercial', name: 'Commercial' },
      { id: 'punjabi', name: 'Punjabi' },
      { id: 'marathi', name: 'Marathi' },
      { id: 'edm', name: 'EDM' },
      { id: 'house', name: 'House' },
      { id: 'techno', name: 'Techno' },
      { id: 'hip-hop', name: 'Hip-Hop' },
      { id: 'rnb', name: 'R&B' },
      { id: 'retro', name: 'Retro' },
    ] as GenreItem[],
  },

  venues: {
    headline: 'THE PLACES. THE ENERGY. THE MEMORIES.',
    items: [
      {
        id: 'fisco-poolside',
        name: 'Fisco Poolside',
        image: '/images/DJ_MANAL_live_event_crowd_enhanced.jpg',
        imageAlt:
          'DJ MANAL performing at a live event with crowd dancing beneath overhead lights',
      },
      {
        id: 'agent-jack-borivali',
        name: 'Agent Jack, Borivali',
        image: '/images/DJ_MANAL_green_crowd_event_enhanced.jpg',
        imageAlt:
          'DJ MANAL performing for an energetic crowd under green outdoor event lighting',
      },
      {
        id: 'times-square-malad',
        name: 'Times Square, Malad',
        image: '/images/Neon%20DJ%20Console%20with%20Headphones.jpg',
        imageAlt:
          'DJ MANAL neon-lit DJ console and headphones setup ready for a late-night set',
      },
      {
        id: 'fisco-dahisar',
        name: 'Fisco, Dahisar',
        image: '/images/DJ_MANAL_statue_dj_enhanced.jpg',
        imageAlt:
          'DJ MANAL performing live in front of a large illuminated decorative sculpture',
      },
    ] as VenueItem[],
  },

  events: {
    headline: 'EVERY CROWD HAS A RHYTHM.',
    ctaLabel: 'BOOK DJ MANAL',
    items: [
      {
        id: 'club-nights',
        title: 'Club Nights',
        description:
          'High-energy open-format sets engineered for packed dance floors and late-night momentum.',
        image: '/images/Neon%20DJ%20Console%20with%20Headphones.jpg',
        imageAlt:
          'Neon-lit DJ console and headphones with DJ MANAL branding',
      },
      {
        id: 'festivals',
        title: 'Festivals',
        description:
          'Commanding stage presence and widescreen transitions built for large-scale crowds.',
        image: '/images/DJ_MANAL_statue_dj_enhanced.jpg',
        imageAlt:
          'DJ MANAL performing in front of a monumental illuminated sculpture',
      },
      {
        id: 'college-events',
        title: 'College Events',
        description:
          'Fast-paced mixes uniting Bollywood, Punjabi, Hip-Hop, EDM, and campus favorites.',
        image: '/images/DJ_MANAL_green_crowd_event_enhanced.jpg',
        imageAlt:
          'DJ MANAL at the booth with an energized crowd under green stage lights',
      },
      {
        id: 'weddings',
        title: 'Weddings',
        description:
          'Tailored soundtracks across sangeet nights, receptions, and unforgettable afterparties.',
        image: '/images/DJ_MANAL_live_event_crowd_enhanced.jpg',
        imageAlt:
          'DJ MANAL performing live with an outdoor crowd dancing under warm string lights',
      },
      {
        id: 'corporate-events',
        title: 'Corporate Events',
        description:
          'Polished multi-genre programming shifting smoothly from reception ambiance to dance floor.',
        image: '/images/manalfront.jpg',
        imageAlt:
          'DJ MANAL BEYOND THE BEAT promotional visual showcasing live performances',
      },
      {
        id: 'private-events',
        title: 'Private Events',
        description:
          'Custom-curated music sets shaped around your guests, venue, and celebration mood.',
        image: '/images/DJ_MANAL_live_event_crowd_enhanced.jpg',
        imageAlt:
          'Live DJ booth and crowd atmosphere captured during an evening performance',
      },
    ] as EventFormatItem[],
  },

  gallery: {
    headline: 'FEEL THE MOMENT.',
    photos: [
      {
        id: 'gal-banner',
        src: '/images/manalfront.jpg',
        alt: 'DJ MANAL official BEYOND THE BEAT promotional artwork',
        title: 'DJ MANAL — BEYOND THE BEAT.',
        caption: 'Official DJ MANAL promotional visual',
        orientation: 'landscape',
      },
      {
        id: 'gal-statue',
        src: '/images/DJ_MANAL_statue_dj_enhanced.jpg',
        alt: 'DJ MANAL performing live in front of a giant decorative sculpture',
        title: 'Live Performance',
        caption: 'DJ MANAL performing in front of the monumental sculpture',
        orientation: 'portrait',
      },
      {
        id: 'gal-console',
        src: '/images/Neon%20DJ%20Console%20with%20Headphones.jpg',
        alt: 'Neon DJ console and headphones with DJ MANAL monitor display',
        title: 'Console & Sound',
        caption: 'DJ console and headphones under neon booth lighting',
        orientation: 'portrait',
      },
      {
        id: 'gal-green',
        src: '/images/DJ_MANAL_green_crowd_event_enhanced.jpg',
        alt: 'Outdoor live event with DJ MANAL and crowd under green lighting',
        title: 'Green-Lit Crowd',
        caption: 'Outdoor crowd energy under green stage lighting',
        orientation: 'square',
      },
      {
        id: 'gal-live',
        src: '/images/DJ_MANAL_live_event_crowd_enhanced.jpg',
        alt: 'DJ MANAL with Numark headphones and laptop overlooking an outdoor dance floor',
        title: 'Live Crowd Atmosphere',
        caption: 'Behind the decks with a full dance floor under string lights',
        orientation: 'portrait',
      },
    ] as GalleryPhoto[],
  },

  contact: {
    headline: "LET'S MAKE THE NIGHT UNFORGETTABLE.",
    subtitle: 'Planning an event? Bring DJ MANAL to your next experience.',
    ctaPrimary: 'BOOK DJ MANAL',
    phoneDisplay: '9082342949',
    phoneHref: 'tel:+919082342949',
    emailDisplay: 'manaljadhav0808@gmail.com',
    emailHref: 'mailto:manaljadhav0808@gmail.com',
    instagramHandle: '@Djmanal.08',
    instagramHref: 'https://www.instagram.com/djmanal.08/',
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} DJ MANAL. All rights reserved.`,
  },
};
