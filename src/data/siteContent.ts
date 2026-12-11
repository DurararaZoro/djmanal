export interface NavItem {
  label: string;
  href: string;
}

export interface GenreItem {
  id: string;
  index: string;
  name: string;
  character: string;
  sonicSignature: string;
  accent: string;
  bpmRange: string;
  bars: number[];
}

export interface VenueItem {
  id: string;
  index: string;
  name: string;
  location: string | null;
  environment: string;
  image: string;
  imageAlt: string;
}

export interface EventFormatItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  accent: string;
  image: string;
  imageAlt: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

/**
 * CENTRALIZED CONTENT CONFIGURATION
 * Replace placeholder images, bio notes, or contact placeholders here
 * without touching component logic.
 */
export const siteContent = {
  brand: {
    name: 'DJ MANAL',
    role: 'OPEN FORMAT DJ',
    tagline: 'BEYOND THE BEAT.',
    subHeadline: 'DJ MANAL — OPEN FORMAT DJ.',
    description:
      'Creating unforgettable musical experiences through rhythm, energy, and sound.',
    pillars: ['MUSIC', 'ENERGY', 'IDENTITY', 'EXPERIENCE'],
  },

  navigation: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'GENRES', href: '#genres' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'EVENTS', href: '#events' },
    { label: 'CONTACT', href: '#contact' },
  ] as NavItem[],

  hero: {
    image: '/images/hero-dj.jpg',
    imageAlt:
      'Artistic placeholder visual: silhouettes of a DJ booth bathed in electric orange stage haze and club beams',
    placeholderNote: 'ARTISTIC VISUAL PLACEHOLDER — REPLACE WITH DJ MANAL PHOTOGRAPHY',
    primaryCta: 'EXPLORE THE EXPERIENCE',
    secondaryCta: 'BOOK DJ MANAL',
  },

  about: {
    index: '02',
    eyebrow: 'THE ARTIST',
    headline: 'THE ARTIST BEHIND THE SOUND.',
    lead: 'DJ MANAL is an Open Format DJ driven by crowd chemistry, seamless genre transitions, and high-voltage live pacing.',
    paragraphs: [
      'Moving fluidly between commercial anthems, Bollywood energy, heavy electronic grooves, and underground club textures, DJ MANAL builds every set around the room rather than a rigid script.',
      'From packed club floors and open-air stages to curated private celebrations, each performance reads the pulse of the crowd in real time — shifting tempo, tension, and atmosphere to keep every audience locked in.',
    ],
    editableNote:
      'Editable Artist Bio: Add confirmed biography highlights, press quotes, or residency notes in src/data/siteContent.ts when supplied.',
    pillars: [
      {
        label: 'IDENTITY',
        value: 'Open-Format Specialist',
      },
      {
        label: 'CRAFT',
        value: 'Multi-Genre Live Blending',
      },
      {
        label: 'FOCUS',
        value: 'Real-Time Crowd Reading',
      },
      {
        label: 'DELIVERY',
        value: 'High-Energy Stage Presence',
      },
    ],
    image: '/images/artist-portrait.jpg',
    imageAlt:
      'Artistic placeholder visual: moody editorial silhouette of a DJ wearing studio headphones under dramatic contrast lighting',
  },

  genres: {
    index: '03',
    eyebrow: 'SONIC SPECTRUM',
    headline: 'ONE ARTIST. ENDLESS SOUNDS.',
    subtitle:
      'Select or hover a genre to inspect its live sonic profile. Ten distinct musical languages woven into one continuous open-format experience.',
    items: [
      {
        id: 'bollywood',
        index: '01',
        name: 'Bollywood',
        character: 'Euphoric Hooks & Peak-Hour Anthems',
        sonicSignature:
          'High-impact vocal drops, percussion flips, and crowd-wide singalong energy engineered for peak-night lift.',
        accent: '#ff4d1c',
        bpmRange: '100–130 BPM',
        bars: [42, 88, 65, 96, 74, 92, 54, 84, 70, 90, 48, 78],
      },
      {
        id: 'commercial',
        index: '02',
        name: 'Commercial',
        character: 'Global Chart Heat & Crossover Grooves',
        sonicSignature:
          'Crisp club-ready edits of universally recognized floor fillers that unite diverse rooms instantly.',
        accent: '#ff8a3d',
        bpmRange: '115–128 BPM',
        bars: [58, 72, 90, 82, 66, 94, 76, 62, 88, 84, 70, 60],
      },
      {
        id: 'punjabi',
        index: '03',
        name: 'Punjabi',
        character: 'Dhol Drive & Unstoppable Basslines',
        sonicSignature:
          'Heavy low-end weight paired with infectious rhythmic bounce built to ignite dance floors from the first bar.',
        accent: '#d4ff2a',
        bpmRange: '92–115 BPM',
        bars: [85, 64, 98, 52, 90, 74, 96, 60, 88, 92, 56, 82],
      },
      {
        id: 'marathi',
        index: '04',
        name: 'Marathi',
        character: 'Celebratory Percussion & Regional Pulse',
        sonicSignature:
          'Vibrant festival-grade rhythm and unmistakable regional energy tailored for joyous crowd moments.',
        accent: '#ffb82e',
        bpmRange: '105–135 BPM',
        bars: [60, 94, 78, 86, 96, 68, 84, 92, 72, 88, 94, 66],
      },
      {
        id: 'edm',
        index: '05',
        name: 'EDM',
        character: 'Festival Drops & Widescreen Tension',
        sonicSignature:
          'Expansive synth builds, explosive mainstage payoffs, and kinetic light-sync momentum.',
        accent: '#ff4d1c',
        bpmRange: '126–132 BPM',
        bars: [34, 48, 66, 84, 98, 100, 92, 76, 54, 88, 96, 72],
      },
      {
        id: 'house',
        index: '06',
        name: 'House',
        character: 'Hypnotic Four-on-the-Floor Warmth',
        sonicSignature:
          'Rolling basslines, soulful vocal chops, and sunlit poolside to late-night club groove architecture.',
        accent: '#d4ff2a',
        bpmRange: '120–126 BPM',
        bars: [74, 74, 86, 78, 72, 88, 76, 74, 90, 80, 74, 84],
      },
      {
        id: 'techno',
        index: '07',
        name: 'Techno',
        character: 'Industrial Precision & Darkroom Drive',
        sonicSignature:
          'Relentless sub-bass pressure, sharp metallic textures, and hypnotic underground progression.',
        accent: '#8b5cf6',
        bpmRange: '130–142 BPM',
        bars: [92, 46, 94, 52, 96, 48, 92, 58, 98, 50, 94, 62],
      },
      {
        id: 'hip-hop',
        index: '08',
        name: 'Hip-Hop',
        character: 'Sub-Heavy 808s & Turntable Attitude',
        sonicSignature:
          'Sharp wordplay, crisp snare snaps, and bold transitions anchored by trunk-rattling low end.',
        accent: '#ff4d1c',
        bpmRange: '85–102 BPM',
        bars: [88, 40, 62, 94, 44, 78, 90, 38, 72, 86, 46, 68],
      },
      {
        id: 'rnb',
        index: '09',
        name: 'R&B',
        character: 'Velvet Grooves & Late-Night Atmosphere',
        sonicSignature:
          'Smooth harmonic blends, lush chords, and intimate after-hours pacing that shifts the room temperature.',
        accent: '#a78bfa',
        bpmRange: '72–98 BPM',
        bars: [44, 56, 68, 62, 52, 74, 66, 58, 70, 60, 48, 54],
      },
      {
        id: 'retro',
        index: '10',
        name: 'Retro',
        character: 'Timeless Classics & Nostalgic Gold',
        sonicSignature:
          'Iconic throwbacks re-imagined with modern club punch, bridging generations on a single dance floor.',
        accent: '#f4f1ea',
        bpmRange: '108–124 BPM',
        bars: [64, 78, 70, 82, 76, 86, 68, 80, 74, 88, 72, 76],
      },
    ] as GenreItem[],
  },

  venues: {
    index: '04',
    eyebrow: 'VENUE EXPERIENCE',
    headline: 'THE PLACES. THE ENERGY. THE MEMORIES.',
    subtitle:
      'Featured spaces where DJ MANAL has stepped behind the decks to shape the night.',
    items: [
      {
        id: 'fisco-poolside',
        index: '01',
        name: 'Fisco Poolside',
        location: null,
        environment: 'Open-Air Poolside Atmosphere',
        image: '/images/venue-poolside.jpg',
        imageAlt:
          'Artistic placeholder visual: luxury night poolside lounge illuminated by warm amber and orange reflections',
      },
      {
        id: 'agent-jack-borivali',
        index: '02',
        name: 'Agent Jack',
        location: 'Borivali',
        environment: 'High-Energy Nightlife Floor',
        image: '/images/venue-club.jpg',
        imageAlt:
          'Artistic placeholder visual: energetic underground club interior with dramatic overhead light beams and haze',
      },
      {
        id: 'times-square-malad',
        index: '03',
        name: 'Times Square',
        location: 'Malad',
        environment: 'Late-Night Lounge & Dance Set',
        image: '/images/venue-lounge.jpg',
        imageAlt:
          'Artistic placeholder visual: architectural dark lounge bar with sleek amber lighting and DJ console silhouette',
      },
      {
        id: 'fisco-dahisar',
        index: '04',
        name: 'Fisco',
        location: 'Dahisar',
        environment: 'Weekend Crowd Ignition',
        image: '/images/venue-dahisar.jpg',
        imageAlt:
          'Artistic placeholder visual: dynamic club crowd and warm orange stage wash in a dark nightlife venue',
      },
    ] as VenueItem[],
  },

  events: {
    index: '05',
    eyebrow: 'EVENT FORMATS',
    headline: 'EVERY CROWD HAS A RHYTHM.',
    subtitle:
      'Tailored musical direction for intimate gatherings, luxury celebrations, and full-scale dance floors.',
    ctaLabel: 'INQUIRE FOR YOUR EVENT',
    items: [
      {
        id: 'club-nights',
        index: '01',
        title: 'Club Nights',
        tagline: 'Peak-hour pressure & seamless floor control',
        description:
          'Built for high-energy nightlife rooms — reading the floor shift by shift from warm-up groove to closing intensity.',
        accent: '#ff4d1c',
        image: '/images/event-club.jpg',
        imageAlt:
          'Artistic placeholder visual: nightclub dance floor under dramatic strobe beams and smoke',
        layoutSpan: 'wide',
      },
      {
        id: 'festivals',
        index: '02',
        title: 'Festivals',
        tagline: 'Widescreen drops for massive open-air energy',
        description:
          'Big-room pacing, dramatic transitions, and high-impact multi-genre lifts built for large stages and standing crowds.',
        accent: '#d4ff2a',
        image: '/images/event-festival.jpg',
        imageAlt:
          'Artistic placeholder visual: open-air festival stage with towering light arrays and crowd silhouettes',
        layoutSpan: 'tall',
      },
      {
        id: 'college-events',
        index: '03',
        title: 'College Events',
        tagline: 'Unfiltered youth energy & non-stop anthems',
        description:
          'Fast-paced open-format sets blending Bollywood, Punjabi, Hip-Hop, EDM, and viral floor anthems.',
        accent: '#ff4d1c',
        image: '/images/event-college.jpg',
        imageAlt:
          'Artistic placeholder visual: packed youth concert crowd with hands raised under orange and violet lights',
        layoutSpan: 'standard',
      },
      {
        id: 'weddings',
        index: '04',
        title: 'Weddings',
        tagline: 'Curated soundtracks for every celebration chapter',
        description:
          'From sangeet power sets and Baraat energy to afterparty grooves that keep every generation dancing together.',
        accent: '#ffb82e',
        image: '/images/event-wedding.jpg',
        imageAlt:
          'Artistic placeholder visual: luxury evening celebration dance floor with warm golden lighting',
        layoutSpan: 'standard',
      },
      {
        id: 'corporate-events',
        index: '05',
        title: 'Corporate Events',
        tagline: 'Polished atmosphere to electric afterparty',
        description:
          'Refined House, R&B, and Commercial selections for receptions transitioning smoothly into an energized celebration.',
        accent: '#8b5cf6',
        image: '/images/event-corporate.jpg',
        imageAlt:
          'Artistic placeholder visual: upscale contemporary corporate afterparty space with architectural lighting',
        layoutSpan: 'standard',
      },
      {
        id: 'private-events',
        index: '06',
        title: 'Private Events',
        tagline: 'Bespoke sets crafted around your guest list',
        description:
          'Intimate villas, rooftop soirées, and milestone nights scored to match the exact mood of your room.',
        accent: '#d4ff2a',
        image: '/images/event-private.jpg',
        imageAlt:
          'Artistic placeholder visual: stylish rooftop private party with moody sunset and neon reflections',
        layoutSpan: 'wide',
      },
    ] as EventFormatItem[],
  },

  gallery: {
    index: '06',
    eyebrow: 'VISUAL EXPERIENCE',
    headline: 'FEEL THE MOMENT.',
    subtitle:
      'Atmospheric nightlife studies and stage visuals (replaceable artistic placeholders — swap in client performance photography in src/data/siteContent.ts).',
    photos: [
      {
        id: 'gal-1',
        src: '/images/gallery-decks.jpg',
        alt: 'Artistic placeholder: close-up of professional DJ decks and glowing mixer faders in a dark booth',
        category: 'DECKS & CONTROL',
        caption: 'Precision cueing & tactile mixer workflow (Placeholder)',
        aspect: 'portrait',
      },
      {
        id: 'gal-2',
        src: '/images/hero-dj.jpg',
        alt: 'Artistic placeholder: DJ silhouette framed by warm orange haze and stage backlighting',
        category: 'STAGE PRESENCE',
        caption: 'Commanding the booth through smoke and light (Placeholder)',
        aspect: 'landscape',
      },
      {
        id: 'gal-3',
        src: '/images/event-festival.jpg',
        alt: 'Artistic placeholder: wide view of concert lighting beams cutting through dark festival air',
        category: 'ATMOSPHERE',
        caption: 'Widescreen stage architecture & crowd scale (Placeholder)',
        aspect: 'square',
      },
      {
        id: 'gal-4',
        src: '/images/venue-dahisar.jpg',
        alt: 'Artistic placeholder: view from behind a DJ booth looking across an energized club dance floor in warm stage wash',
        category: 'CROWD ENERGY',
        caption: 'Peak-hour connection across the floor (Placeholder)',
        aspect: 'portrait',
      },
      {
        id: 'gal-5',
        src: '/images/venue-poolside.jpg',
        alt: 'Artistic placeholder: open-air poolside night deck with architectural reflections',
        category: 'POOLSIDE NIGHTS',
        caption: 'Open-air rhythm beneath the night sky (Placeholder)',
        aspect: 'landscape',
      },
      {
        id: 'gal-6',
        src: '/images/event-club.jpg',
        alt: 'Artistic placeholder: volumetric spotlight beams cutting through dark nightclub smoke above a crowd',
        category: 'LIGHT & SMOKE',
        caption: 'Sculptural beams & rhythmic atmosphere (Placeholder)',
        aspect: 'square',
      },
    ] as GalleryPhoto[],
  },

  contact: {
    index: '07',
    eyebrow: 'BOOKING & INQUIRIES',
    headline: "LET'S MAKE THE NIGHT UNFORGETTABLE.",
    subtitle:
      'Now accepting bookings for club nights, festivals, weddings, college events, corporate gatherings, and private celebrations.',
    ctaPrimary: 'BOOK DJ MANAL NOW',
    placeholderNotice:
      'Contact details below are editable placeholders in src/data/siteContent.ts until finalized artist details are provided.',
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    phoneHref: 'tel:+910000000000',
    emailDisplay: 'booking.djmanal.placeholder@gmail.com',
    emailHref: 'mailto:booking.djmanal.placeholder@gmail.com',
    instagramHandle: '@djmanal.placeholder',
    instagramHref: 'https://www.instagram.com/',
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} DJ MANAL. ALL RIGHTS RESERVED.`,
    tagline: 'MUSIC. ENERGY. IDENTITY. EXPERIENCE.',
  },
};
