export const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT', path: '/about' },
  { label: 'DESIGNERS', path: '/designers' },
  { label: 'RUNWAY', path: '/runway' },
  { label: 'SCHEDULE', path: '/schedule' },
  { label: 'GALLERY', path: '/gallery' },
  { label: 'CONTACT', path: '/contact' },
];

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2000&q=85';

export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85';

export const RUNWAY_IMAGE =
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=85';

export const TICKETS_BG_IMAGE =
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1800&q=80';

export const DESIGNERS = [
  {
    id: 'rohit-rahul',
    name: 'Rohit Gandhi + Rahul Khanna',
    specialty: 'Couture',
    collection: 'Nocturne in Obsidian',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    bio: 'Architectural silhouettes sculpted in liquid silk, jet-black tulle, and hand-embroidered metallic threadwork.',
    showTime: 'APR 12 · 19:30 IST',
  },
  {
    id: 'falguni-shane',
    name: 'Falguni Shane Peacock',
    specialty: 'Bridal',
    collection: 'Ivory Mirage',
    image:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=85',
    bio: 'Dramatic feathered ruffles and gilded crystal corsetry merging old-world grandeur with avant-garde poise.',
    showTime: 'APR 13 · 20:00 IST',
  },
  {
    id: 'sabyasachi',
    name: 'Sabyasachi Mukherjee',
    specialty: 'Heritage',
    collection: 'The Royal Archive',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
    bio: 'Heirloom handlooms reimagined through deep charcoal velvets, antique zardozi, and timeless drape.',
    showTime: 'APR 14 · 19:00 IST',
  },
  {
    id: 'anamika-khanna',
    name: 'Anamika Khanna',
    specialty: 'Avant-Garde',
    collection: 'Form & Shadow',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
    bio: 'Fluid asymmetric layering and sculptural tailoring that redefine contemporary Indian couture.',
    showTime: 'APR 14 · 21:00 IST',
  },
];

export const SCHEDULE_DAYS = [
  {
    date: 'APR 12',
    title: 'Opening Ceremony & Designer Showcase',
    events: [
      {
        time: '16:00',
        name: 'Press Preview & Red Carpet',
        venue: 'Grand Foyer',
        detail: 'International press accreditation, editorial portraits, and champagne reception.',
      },
      {
        time: '18:00',
        name: 'Opening Ceremony',
        venue: 'Main Arena',
        detail: 'Live orchestral prelude and opening address celebrating a decade of couture.',
      },
      {
        time: '19:30',
        name: 'Rohit Gandhi + Rahul Khanna',
        venue: 'Runway Pavilion A',
        detail: 'Premiere presentation of "Nocturne in Obsidian" — Autumn/Winter Couture.',
      },
    ],
  },
  {
    date: 'APR 13',
    title: 'Runway Performances & Panel Discussions',
    events: [
      {
        time: '13:30',
        name: 'Editorial Panel: Future of Luxury',
        venue: 'The Atelier Room',
        detail: 'Creative directors and editors discuss craftsmanship, sustainability, and digital runways.',
      },
      {
        time: '17:00',
        name: 'Emerging Voices Collective',
        venue: 'Runway Pavilion B',
        detail: 'A curated showcase spotlighting six breakthrough avant-garde fashion houses.',
      },
      {
        time: '20:00',
        name: 'Falguni Shane Peacock',
        venue: 'Main Arena',
        detail: 'Theatrical runway performance presenting "Ivory Mirage".',
      },
    ],
  },
  {
    date: 'APR 14',
    title: 'Grand Finale & Closing Ceremony',
    events: [
      {
        time: '16:30',
        name: 'Backstage & Archive Exhibition',
        venue: 'Gallery Hall',
        detail: 'Private walkthrough of artisanal looms, sketches, and couture embroidery studies.',
      },
      {
        time: '19:00',
        name: 'Sabyasachi Mukherjee',
        venue: 'Main Arena',
        detail: 'A landmark evening celebrating Indian textile heritage and modern minimalism.',
      },
      {
        time: '21:00',
        name: 'Grand Finale — Anamika Khanna',
        venue: 'Main Arena',
        detail: 'Closing runway showcase followed by the official After-Party at The Terrace.',
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Sculpted Silhouette — Backstage',
    category: 'Backstage',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    span: 'tall',
  },
  {
    id: 2,
    title: 'Final Touch Before the Curtain',
    category: 'Backstage',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85',
    span: 'normal',
  },
  {
    id: 3,
    title: 'Golden Hour Portrait',
    category: 'Editorial',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85',
    span: 'normal',
  },
  {
    id: 4,
    title: 'Runway Walk — Act II',
    category: 'Runway',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
    span: 'wide',
  },
  {
    id: 5,
    title: 'Monochrome Tailoring',
    category: 'Collections',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    span: 'tall',
  },
  {
    id: 6,
    title: 'Evening Couture Study',
    category: 'Editorial',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
    span: 'normal',
  },
];

export const TICKET_TIERS = [
  {
    id: 'general',
    name: 'General Admission',
    price: '₹1,999',
    numericPrice: 1999,
    subtitle: 'Access to all shows',
    perks: [
      'Entry to all 3-day main runway showcases',
      'Access to Gallery Hall & Archive Exhibition',
      'Official digital lookbook & schedule pass',
    ],
  },
  {
    id: 'vip',
    name: 'VIP Experience',
    price: '₹4,999',
    numericPrice: 4999,
    subtitle: 'Premium seating + perks',
    featured: true,
    perks: [
      'Reserved elevated seating across all shows',
      'VIP Lounge access with artisanal refreshments',
      'Priority red-carpet entry & press wall access',
      'Curated Fashion Week welcome gift edition',
    ],
  },
  {
    id: 'front-row',
    name: 'Front Row',
    price: '₹9,999',
    numericPrice: 9999,
    subtitle: 'The ultimate experience',
    perks: [
      'Guaranteed Front Row seating for all headliners',
      'Private backstage preview & designer meet-and-greet',
      'Invitation to the Official Closing After-Party',
      'Dedicated concierge & valet arrival service',
    ],
  },
];
