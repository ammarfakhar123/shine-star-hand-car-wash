export interface ServiceItem {
  id: string;
  slug: string;
  serviceNumber?: string;
  name: string;
  tagline: string;
  priceDisplay: string;
  pricingBreakdown: { label: string; price: string }[];
  description: string;
  highlights: string[];
  image: string;
  badge: string;
}

export interface AddOnItem {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Snow Foam & Wash' | 'Interior Valeting' | 'Gloss & Finish';
  description: string;
  src: string;
}

export const BUSINESS_INFO = {
  name: 'SHINE STAR HAND CAR WASH',
  shortName: 'Shine Star',
  city: 'Birmingham',
  addressLines: [
    'Yard & Car Park,',
    '314 Summer Lane,',
    'Birmingham B19 3RH,',
    'United Kingdom.',
  ],
  fullAddress: 'Yard & Car Park, 314 Summer Lane, Birmingham B19 3RH, United Kingdom',
  shortAddress: '314 Summer Lane, Birmingham B19 3RH',
  phoneDisplay: '+44 7310 281656',
  phoneHref: 'tel:+447310281656',
  whatsappNumber: '447310281656',
  openingHours: 'Monday – Sunday: 9:00 AM – 7:00 PM',
  openingHoursShort: 'Mon – Sun: 9:00 AM – 7:00 PM',
  daysOpen: 'Open 7 Days a Week',
  developerName: 'Muhammad Ammar Fakhar',
  developerLinkedIn: 'https://www.linkedin.com/in/muhammad-ammar-fakhar/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=314+Summer+Lane+Birmingham+B19+3RH+UK',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=314+Summer+Lane,+Birmingham+B19+3RH,+United+Kingdom&output=embed',
  defaultWhatsAppMessage:
    'Hi Shine Star Hand Car Wash, I would like to enquire about your car detailing services. My car model is ______.',
};

export function buildWhatsAppUrl(message: string = BUSINESS_INFO.defaultWhatsAppMessage): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceQuoteUrl(serviceName: string, priceInfo?: string): string {
  const detail = priceInfo ? ` (${priceInfo})` : '';
  const msg = `Hi Shine Star Hand Car Wash, I would like a quote for ${serviceName}${detail}. My car model is ______.`;
  return buildWhatsAppUrl(msg);
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'wash-and-dry',
    slug: 'wash-and-dry',
    name: 'WASH & DRY',
    tagline: 'Safe Hand Wash & Spotless Dry',
    priceDisplay: '£7',
    pricingBreakdown: [{ label: 'Standard Exterior Wash', price: '£7' }],
    description:
      'Professional exterior hand wash and drying to leave your car clean and fresh.',
    highlights: [
      'Safe hand wash exterior clean',
      'Snow foam pre-soak lift',
      'Thorough rinse & microfibre dry',
      'Clean, streak-free exterior finish',
    ],
    image: '/images/wash-dry-foam.jpg',
    badge: 'Express Care',
  },
  {
    id: 'inside-and-out',
    slug: 'inside-and-out',
    name: 'INSIDE & OUT',
    tagline: 'Complete Cabin & Bodywork Refresh',
    priceDisplay: 'From £15',
    pricingBreakdown: [
      { label: 'Small Car', price: '£15' },
      { label: 'SUV', price: '£20' },
    ],
    description:
      'Complete interior and exterior cleaning for a fresh, spotless finish.',
    highlights: [
      'Full exterior hand wash & dry',
      'Thorough interior vacuuming',
      'Dashboard, console & trim wipe-down',
      'Interior & exterior glass clean',
    ],
    image: '/images/interior-valet.jpg',
    badge: 'Most Popular',
  },
  {
    id: 'mini-valet',
    slug: 'mini-valet',
    name: 'MINI VALET',
    tagline: 'Enhanced Protection & Gloss Finish',
    priceDisplay: 'From £20',
    pricingBreakdown: [
      { label: 'Small Car', price: '£20' },
      { label: 'SUV', price: '£25' },
    ],
    description:
      'Complete hand wash and interior refresh upgraded with protective spray wax and crisp tyre care.',
    highlights: [
      'Exterior wash',
      'Interior cleaning',
      'Spray wax',
      'Tyre cleaning',
    ],
    image: '/images/mini-valet-wax.jpg',
    badge: 'Best Value',
  },
  {
    id: 'full-valet',
    slug: 'full-valet',
    name: 'FULL VALET',
    tagline: 'Comprehensive Deep Clean & Restoration',
    priceDisplay: 'From £50',
    pricingBreakdown: [{ label: 'Starting From', price: '£50' }],
    description:
      'Deep interior and exterior cleaning for a refreshed, detailed finish.',
    highlights: [
      'Deep exterior hand wash & decontamination',
      'Intensive interior vacuum & deep surface clean',
      'Detailed trim, sills & wheel care',
      'Tailored quote based on your car model',
    ],
    image: '/images/full-valet-prestige.jpg',
    badge: 'Signature Detail',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'hand-wash',
    num: '01',
    title: 'Professional Hand Car Wash',
    description:
      'Every vehicle is washed carefully by hand rather than harsh automated brushes, protecting paintwork and trim.',
    image: '/images/hand-wash-mitt.jpg',
  },
  {
    id: 'attention-detail',
    num: '02',
    title: 'Attention to Every Detail',
    description:
      'From door shuts and alloy wheels to cabin crevices, we focus on the small details that make a noticeable difference.',
    image: '/images/dashboard-detailing.jpg',
  },
  {
    id: 'affordable-pricing',
    num: '03',
    title: 'Affordable Pricing',
    description:
      'Clear, honest pricing starting from £7 for a Wash & Dry, with straightforward rates for small cars and SUVs.',
    image: '/images/pressure-rinse.jpg',
  },
  {
    id: 'quality-products',
    num: '04',
    title: 'Quality Cleaning Products',
    description:
      'We use thick snow foam, gentle automotive shampoos, spray wax, and fresh microfibre cloths for a glossy finish.',
    image: '/images/mini-valet-wax.jpg',
  },
  {
    id: 'birmingham-location',
    num: '05',
    title: 'Convenient Birmingham Location',
    description:
      'Easy drive-in access at Yard & Car Park, 314 Summer Lane, Birmingham B19 3RH, just minutes from the city centre.',
    image: '/images/detailing-studio.jpg',
  },
  {
    id: 'open-7-days',
    num: '06',
    title: 'Open 7 Days a Week',
    description:
      'Visit us any day from Monday to Sunday, 9:00 AM – 7:00 PM, at a time that fits around your schedule.',
    image: '/images/full-valet-prestige.jpg',
  },
];

export const PROCESS_SHOWCASE_IMAGES = [
  {
    id: 'proc-1',
    title: 'High-Pressure Rinse & Snow Foam',
    category: 'Stage 01 • Exterior Pre-Wash',
    description: 'Thick snow foam and precision rinsing safely lift road film before hand contact.',
    src: '/images/pressure-rinse.jpg',
  },
  {
    id: 'proc-2',
    title: 'Plush Microfibre Hand Washing',
    category: 'Stage 02 • Careful Hand Wash',
    description: 'Soft microfibre mitts and clean rinse water protect clearcoats from swirl marks.',
    src: '/images/hand-wash-mitt.jpg',
  },
  {
    id: 'proc-3',
    title: 'Cabin Vacuum & Trim Detailing',
    category: 'Stage 03 • Interior Valeting',
    description: 'Deep cabin vacuuming, soft brush vent detailing, and streak-free interior glass.',
    src: '/images/dashboard-detailing.jpg',
  },
  {
    id: 'proc-4',
    title: 'Spray Wax & Showroom Finish',
    category: 'Stage 04 • Gloss & Tyres',
    description: 'Protective spray wax buffing, dressed tyres, and mirror reflections before handover.',
    src: '/images/mini-valet-wax.jpg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-pressure-rinse',
    title: 'High-Pressure Grille & Foam Rinse',
    category: 'Snow Foam & Wash',
    description: 'Precision rinse lifting thick snow foam cleanly off front grilles and headlights.',
    src: '/images/pressure-rinse.jpg',
  },
  {
    id: 'gal-full-prestige',
    title: 'Full Valet Showroom Mirror Finish',
    category: 'Gloss & Finish',
    description: 'Deep black bodywork gleaming under overhead detailing bay lights.',
    src: '/images/full-valet-prestige.jpg',
  },
  {
    id: 'gal-interior-valet',
    title: 'Deep Leather & Carpet Vacuuming',
    category: 'Interior Valeting',
    description: 'Thorough interior vacuuming and black leather seat care.',
    src: '/images/interior-valet.jpg',
  },
  {
    id: 'gal-mini-wax',
    title: 'Spray Wax & Microfibre Buffing',
    category: 'Gloss & Finish',
    description: 'Protective spray wax mist and hydrophobic water-beading sheen.',
    src: '/images/mini-valet-wax.jpg',
  },
  {
    id: 'gal-dashboard-brush',
    title: 'Precision Cockpit & Vent Detailing',
    category: 'Interior Valeting',
    description: 'Soft detailing brush care around steering controls, vents, and gloss trim.',
    src: '/images/dashboard-detailing.jpg',
  },
  {
    id: 'gal-wash-bay',
    title: 'Snow Foam Wash & Bay Rinse',
    category: 'Snow Foam & Wash',
    description: 'Thick snow foam pre-soak and crisp rinse inside our wash bay.',
    src: '/images/wash-dry-foam.jpg',
  },
  {
    id: 'gal-snow-foam-suv',
    title: 'SUV Thick Snow Foam Coverage',
    category: 'Snow Foam & Wash',
    description: 'Full foam lance blanket lifting dirt gently on larger SUVs.',
    src: '/images/snow-foam-wash.jpg',
  },
  {
    id: 'gal-hand-mitt',
    title: 'Soft Microfibre Hand Wash',
    category: 'Snow Foam & Wash',
    description: 'Gentle hand washing across bonnets, grilles, and badges.',
    src: '/images/hand-wash-mitt.jpg',
  },
  {
    id: 'gal-wheel-gloss',
    title: 'Alloy Wheel & Satin Tyre Care',
    category: 'Gloss & Finish',
    description: 'Cleaned multi-spoke alloys paired with crisp satin tyre dressing.',
    src: '/images/wheel-wax-gloss.jpg',
  },
  {
    id: 'gal-hero-beading',
    title: 'Hydrophobic Gloss & Water Beading',
    category: 'Gloss & Finish',
    description: 'Deep wet-look reflection across freshly protected paintwork.',
    src: '/images/hero-detailing.jpg',
  },
  {
    id: 'gal-studio-dual',
    title: 'Coupe & SUV Valeting Finish',
    category: 'Interior Valeting',
    description: 'Everyday saloons and family SUVs finished cleanly inside and out.',
    src: '/images/detailing-studio.jpg',
  },
];
