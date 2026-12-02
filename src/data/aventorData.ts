import { CatererBusiness, ContactPerson, EventItem, LanguageOption, VenueOption } from '../types';

export const DISCO_BALL_IMG = '/src/assets/images/disco_ball_emblem_1796049305209.jpg';
export const VENUE_BALLROOM_IMG = '/src/assets/images/venue_ballroom_lights_1796049305648.jpg';
export const VENUE_GARDEN_IMG = '/src/assets/images/venue_garden_willows_1796049305499.jpg';
export const CATERING_SPREAD_IMG = '/src/assets/images/catering_austin_spread_1796049306400.jpg';
export const GRAD_PORTRAIT_IMG = '/src/assets/images/grad_party_portrait_1796049306531.jpg';
export const GIFT_BASKET_IMG = '/src/assets/images/gift_basket_celebration_1796049306964.jpg';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    greeting: 'Hello',
    cta: 'Press to proceed with English',
    name: 'English',
    isEnglish: true,
  },
  {
    code: 'zh',
    greeting: '你好',
    cta: '点击继续使用中文',
    name: 'Chinese',
  },
  {
    code: 'ar',
    greeting: 'مرحباً',
    cta: 'اضغط للمتابعة باللغة العربية',
    name: 'Arabic',
    rtl: true,
  },
  {
    code: 'es',
    greeting: 'Hola',
    cta: 'Pulse para continuar con español.',
    name: 'Spanish',
  },
  {
    code: 'hi',
    greeting: 'नमस्ते',
    cta: 'आगे बढ़ने के लिए हिंदी में दबाएँ',
    name: 'Hindi',
  },
  {
    code: 'ru',
    greeting: 'привет',
    cta: 'Нажмите, чтобы продолжить на русском языке.',
    name: 'Russian',
  },
  {
    code: 'de',
    greeting: 'Hallo',
    cta: 'Drücken Sie, um mit Deutsch fortzufahren.',
    name: 'German',
  },
  {
    code: 'fr',
    greeting: 'Bonjour',
    cta: 'Appuyez pour continuer en français.',
    name: 'French',
  },
  {
    code: 'ja',
    greeting: 'こんにちは',
    cta: '日本語で続けるには押してください。',
    name: 'Japanese',
  },
];

export const AUSTIN_CATERERS: CatererBusiness[] = [
  {
    id: 'cat-peached',
    name: 'The Peached Tortilla Catering',
    specialty: 'Modern Asian-Southern tacos & sliders',
    neighborhood: 'Burnet Rd, Austin',
    priceRange: '$28–$45 / guest',
    verified: true,
    accentColor: '#F4729E',
    image: CATERING_SPREAD_IMG,
  },
  {
    id: 'cat-contigo',
    name: 'Contigo Catering',
    specialty: 'Ranch-inspired seasonal family-style feasts',
    neighborhood: 'East Austin',
    priceRange: '$36–$62 / guest',
    verified: true,
    accentColor: '#7A1032',
  },
  {
    id: 'cat-urban-cowboy',
    name: 'Urban Cowboy Catering',
    specialty: 'Smoked brisket & artisan Texas spreads',
    neighborhood: 'South Congress',
    priceRange: '$32–$54 / guest',
    verified: true,
    accentColor: '#B45309',
  },
  {
    id: 'cat-la-pera',
    name: 'La Pera Catering and Events',
    specialty: 'Floral grazing boards & gourmet small bites',
    neighborhood: 'Downtown Austin',
    priceRange: '$30–$48 / guest',
    verified: true,
    accentColor: '#BE185D',
  },
  {
    id: 'cat-fig-brie',
    name: 'Fig and Brie Austin',
    specialty: 'Luxury charcuterie & dessert tables',
    neighborhood: 'Westlake Hills',
    priceRange: '$26–$42 / guest',
    verified: true,
    accentColor: '#9D174D',
  },
  {
    id: 'cat-raahi',
    name: 'Raahi Foods LLC',
    specialty: 'Modern Indian chaat & spiced banquet trays',
    neighborhood: 'North Austin',
    priceRange: '$29–$46 / guest',
    verified: true,
    accentColor: '#D97706',
  },
  {
    id: 'cat-gails',
    name: "Gail's Catering",
    specialty: 'Classic Mediterranean & brunch buffets',
    neighborhood: 'Zilker',
    priceRange: '$24–$39 / guest',
    verified: true,
    accentColor: '#0F766E',
  },
  {
    id: 'cat-nola',
    name: 'Nola Kitchen',
    specialty: 'Gulf Coast plated dinners & Gulf herb mains',
    neighborhood: 'Mueller, Austin',
    priceRange: '$35–$58 / guest',
    verified: true,
    accentColor: '#1E40AF',
  },
  {
    id: 'cat-fuze9',
    name: 'Fuze9 Catering Company',
    specialty: 'Chef-plated fusion tasting stations',
    neighborhood: 'The Domain, Austin',
    priceRange: '$40–$68 / guest',
    verified: true,
    accentColor: '#6D28D9',
  },
];

export const VENUE_OPTIONS: VenueOption[] = [
  {
    id: 'ven-ballroom',
    name: 'The Driskill Mezzanine Ballroom',
    location: 'Downtown Austin, TX',
    capacity: 'Up to 220 guests',
    vibe: 'Draped silk canopies, crystal chandeliers & fairy lights',
    image: VENUE_BALLROOM_IMG,
  },
  {
    id: 'ven-willows',
    name: 'Willow Creek Lakeside Grove',
    location: 'Lake Travis, Austin, TX',
    capacity: 'Up to 160 guests',
    vibe: 'Weeping willows, lakeside ceremony aisle & rose petals',
    image: VENUE_GARDEN_IMG,
  },
  {
    id: 'ven-terrace',
    name: 'Barton Creek Sunset Terrace',
    location: 'West Austin, TX',
    capacity: 'Up to 120 guests',
    vibe: 'Warm candlelit long tables, twilight skyline & string lights',
    image: VENUE_BALLROOM_IMG,
  },
];

export const SAMPLE_CONTACTS: ContactPerson[] = [
  { id: 'c1', name: 'Maya & Priya', relation: 'Best Friends', initials: 'MP', bgTint: '#FBCFE8' },
  { id: 'c2', name: 'Elena & Zoe', relation: 'College Crew', initials: 'EZ', bgTint: '#FDE68A' },
  { id: 'c3', name: 'Nadia Patel', relation: 'Birthday Squad', initials: 'NP', bgTint: '#DDD6FE' },
  { id: 'c4', name: 'Chloe Kim', relation: 'Dance Team', initials: 'CK', bgTint: '#BAE6FD' },
  { id: 'c5', name: 'Sofia & Tara', relation: 'Family', initials: 'ST', bgTint: '#FECDD3' },
  { id: 'c6', name: 'Hannah Brooks', relation: 'Classmate', initials: 'HB', bgTint: '#BBF7D0' },
  { id: 'c7', name: 'Riya & Maya', relation: 'Cousins', initials: 'RM', bgTint: '#FED7AA' },
  { id: 'c8', name: 'Claire Bennett', relation: 'Neighbor', initials: 'CB', bgTint: '#E9D5FF' },
];

export const GIFT_IDEAS_BY_EVENT: Record<string, Array<{ title: string; subtitle: string; price: string; image?: string }>> = {
  'pink-bows': [
    {
      title: 'Blush & Gold 18th Keepsake Basket',
      subtitle: 'Satin bow ribbon, rose-scented candle, skincare & Lindor treats',
      price: '$65.00',
      image: GIFT_BASKET_IMG,
    },
    {
      title: 'Pink Ribbon Plush & Lip Care Set',
      subtitle: 'Pastel bow tissue hamper with beauty minis & keepsake sign',
      price: '$48.00',
    },
    {
      title: 'Rosewood & Ferrero Celebration Tote',
      subtitle: 'Fresh pink garden rose, body lotion, candle & gourmet chocolates',
      price: '$54.00',
    },
  ],
  'grad-sunset': [
    {
      title: 'Congratulations Grad Bear & Floral Box',
      subtitle: 'Cap-and-gown plush bear with red roses & handwritten card',
      price: '$72.00',
      image: GIFT_BASKET_IMG,
    },
    {
      title: 'Pastel Lily & Scholar Bouquet',
      subtitle: 'Stargazer lilies, pink balloon & graduation bear wrap',
      price: '$60.00',
    },
    {
      title: 'Midnight & White Rose Tuxedo Bouquet',
      subtitle: 'Classic black-and-white satin wrap with Ferrero truffles',
      price: '$85.00',
    },
  ],
  'sage-lace': [
    {
      title: 'Just Married Mr & Mrs Keepsake Trunk',
      subtitle: 'Ceramic mugs, linen throws, scented candle & custom vow journal',
      price: '$110.00',
      image: GIFT_BASKET_IMG,
    },
    {
      title: 'Ceramic Bride & Groom Photo Strip Magnet',
      subtitle: 'Hand-sculpted keepsake frame for their wedding photobooth strip',
      price: '$38.00',
    },
    {
      title: 'Illuminated Tuscan Wine & Glass Crate',
      subtitle: 'Wooden keepsake crate with warm fairy lights & etched stemware',
      price: '$95.00',
    },
  ],
  'disco-glam': [
    {
      title: 'Mirrorball Midnight Celebration Basket',
      subtitle: 'Sparkling keepsakes, rose & sandalwood candle & satin ribbon',
      price: '$68.00',
      image: GIFT_BASKET_IMG,
    },
    {
      title: 'Austin Artisan Toast & Truffle Box',
      subtitle: 'Local confectioneries paired with custom engraved glassware',
      price: '$58.00',
    },
    {
      title: 'VIP Hostess Floral & Bath Soak Hamper',
      subtitle: 'Botanical bath salts, fresh pink roses & keepsake card',
      price: '$64.00',
    },
  ],
};

export interface LocalEventItem {
  id: string;
  title: string;
  date: string;
  place: string;
  tag: string;
  category: 'Parties' | 'Tastings' | 'Galas';
  description: string;
  themeTone: 'pink-bows' | 'grad-sunset' | 'sage-lace' | 'disco-glam';
  aiPrompt: string;
  image: string;
}

export const LOCAL_AUSTIN_EVENTS: LocalEventItem[] = [
  {
    id: 'loc-1',
    title: 'Sunset Disco Rooftop Social',
    date: 'Friday · 8:00 PM',
    place: 'East 6th Rooftop Lounge, Austin',
    tag: 'Live DJ & Mirrorball Decor',
    category: 'Parties',
    description: 'Mirrorball lights, rooftop cocktails, and retro-pop vinyl sets overlooking downtown Austin.',
    themeTone: 'disco-glam',
    aiPrompt: 'Disco Rooftop Social: Mirrorball glam rooftop party in Austin at 8:00 PM with sparkling silver and pink vibes',
    image: DISCO_BALL_IMG,
  },
  {
    id: 'loc-2',
    title: 'Candlelit Supper & Tasting Showcase',
    date: 'Saturday · 6:30 PM',
    place: 'South Congress Courtyard, Austin',
    tag: 'Featured Aventor Vendors',
    category: 'Tastings',
    description: 'Sample seasonal grazing spreads, artisanal desserts, and signature mocktails from verified Austin caterers.',
    themeTone: 'pink-bows',
    aiPrompt: 'Candlelit Dinner Party: Intimate Austin supper club with blush florals, grazing boards, and warm candlelight',
    image: CATERING_SPREAD_IMG,
  },
  {
    id: 'loc-3',
    title: 'Lakeside Garden Gala Preview',
    date: 'Sunday · 4:00 PM',
    place: 'Lake Travis Pavilion, Austin',
    tag: 'Open Venue Tour',
    category: 'Galas',
    description: 'Walk through lakeside willow ceremony aisles, draped floral arches, and sunset reception tablescapes.',
    themeTone: 'sage-lace',
    aiPrompt: 'Lakeside Garden Gala: Romantic outdoor celebration under weeping willows with vintage sage and lace styling',
    image: VENUE_GARDEN_IMG,
  },
  {
    id: 'loc-4',
    title: 'Chandelier Ballroom Soiree',
    date: 'Next Thursday · 7:30 PM',
    place: 'Downtown Mezzanine Hall, Austin',
    tag: 'Milestone Celebration',
    category: 'Galas',
    description: 'Draped silk canopies, crystal chandeliers, and champagne tower photo ops for birthdays or grad nights.',
    themeTone: 'grad-sunset',
    aiPrompt: 'Ballroom Milestone Party: Chic evening celebration under crystal chandeliers and draped canopies at 7:30 PM',
    image: VENUE_BALLROOM_IMG,
  },
];

export const NEW_EVENT_DRAFT_TEMPLATE: EventItem = {
  id: 'evt-new-draft',
  ownerId: 'public',
  name: 'New Event (AI Draft)',
  invitation: {
    eventType: 'Custom Celebration',
    title: 'Your Next Celebration',
    subtitle: 'DESIGNED WITH AVIE AI',
    hostLine: 'TELL AVIE YOUR THEME TO PERSONALIZE',
    dateLabel: 'PICK A DATE · AUSTIN, TX',
    monthYear: 'October 2029',
    dayNumber: '18',
    timeLabel: '7:00 PM',
    venueLine: 'Austin, TX',
    rsvpLine: 'RSVP: +123-456-7890',
    themeTone: 'disco-glam',
  },
  invitedContactIds: [],
  notes: {},
};

export const DEFAULT_FALLBACK_EVENTS: EventItem[] = [
  {
    id: 'evt-sacha-18',
    ownerId: 'public',
    name: "Sacha's 18th Birthday",
    invitation: {
      eventType: 'Birthday Party',
      title: 'Birthday Party',
      subtitle: 'YOU ARE INVITED TO',
      hostLine: "TO CELEBRATE SACHA'S 18TH BIRTHDAY",
      dateLabel: 'WEDNESDAY | 13 | SEPTEMBER 2029',
      monthYear: 'September 2029',
      dayNumber: '13',
      timeLabel: '7:00 PM',
      venueLine: '1213 ANYWHERE ST., ANY CITY, ST 12345',
      rsvpLine: 'RSVP: +123-456-7890',
      themeTone: 'pink-bows',
    },
    invitedContactIds: ['c1', 'c3'],
    selectedVenue: 'The Driskill Mezzanine Ballroom',
    selectedCaterer: 'Fig and Brie Austin',
    notes: {
      '13': "Sacha's 18th Birthday Bash — Doors open at 7:00 PM",
      '12': 'Confirm cake & bow floral backdrop delivery',
    },
  },
  {
    id: 'evt-olivia-grad',
    ownerId: 'public',
    name: "Olivia Wilson's Grad Party",
    invitation: {
      eventType: 'Grad Party',
      title: 'She did it!',
      subtitle: 'JOIN US FOR A GRADUATION PARTY IN HONOR OF',
      hostLine: 'Olivia Wilson',
      dateLabel: '25 APRIL | 1 PM - 3PM',
      monthYear: 'April 2029',
      dayNumber: '25',
      timeLabel: '1 PM - 3 PM',
      venueLine: '123 ANYWHERE ST, ANY CITY.',
      rsvpLine: 'RSVP 123-456-7890',
      themeTone: 'grad-sunset',
    },
    invitedContactIds: ['c2', 'c4', 'c6'],
    selectedVenue: 'Barton Creek Sunset Terrace',
    selectedCaterer: 'The Peached Tortilla Catering',
    notes: {
      '25': 'Graduation Celebration — 1:00 PM to 3:00 PM',
      '24': 'Pick up custom maroon & gold balloon arch',
    },
  },
  {
    id: 'evt-miguel-rosa',
    ownerId: 'public',
    name: 'Miguel & Rosa Wedding',
    invitation: {
      eventType: 'Wedding Ceremony and Reception',
      title: 'MIGUEL & ROSA',
      subtitle: 'YOU ARE INVITED TO THE WEDDING OF',
      hostLine: '12.22.2029',
      dateLabel: '12.22.2029',
      monthYear: 'December 2029',
      dayNumber: '22',
      timeLabel: '5:30 PM',
      venueLine: '123 ANYWHERE ST., ANY CITY, ST 12345',
      rsvpLine: 'RSVP TO: +123-456-7890',
      themeTone: 'sage-lace',
    },
    invitedContactIds: ['c1', 'c2', 'c5', 'c7'],
    selectedVenue: 'Willow Creek Lakeside Grove',
    selectedCaterer: 'Contigo Catering',
    notes: {
      '22': 'Wedding Ceremony & Reception — Willow Creek Grove',
      '21': 'Rehearsal dinner at 6:30 PM',
    },
  },
];
