export type PlanTier = 'free' | 'consumer-premium' | 'vendor-promo' | 'vendor-regular';
export type UserRole = 'consumer' | 'vendor';

export type PageView =
  | 'home'
  | 'ai'
  | 'explore'
  | 'next-event'
  | 'pricing'
  | 'languages'
  | 'lang-demo-notice'
  | 'login'
  | 'signup';

export type WorkspacePanel =
  | 'avie'
  | 'contacts'
  | 'availability'
  | 'venues'
  | 'catering'
  | 'gifts'
  | 'invitation'
  | 'decor'
  | 'events-near-me';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  planTier: PlanTier;
  businessName?: string;
  businessCategory?: string;
  city?: string;
  scamVerified?: boolean;
}

export interface InvitationData {
  eventType: string;
  title: string;
  subtitle: string;
  hostLine: string;
  dateLabel: string;
  monthYear: string;
  dayNumber: string;
  timeLabel: string;
  venueLine: string;
  rsvpLine: string;
  themeTone: 'pink-bows' | 'grad-sunset' | 'sage-lace' | 'disco-glam';
}

export interface EventItem {
  id: string;
  ownerId: string;
  name: string;
  invitation: InvitationData;
  invitedContactIds: string[];
  selectedVenue?: string;
  selectedCaterer?: string;
  notes: Record<string, string>;
}

export interface ChatMessage {
  id: string;
  sender: 'avie' | 'user';
  text: string;
  suggestions?: string[];
}

export interface LanguageOption {
  code: string;
  greeting: string;
  cta: string;
  name: string;
  isEnglish?: boolean;
  rtl?: boolean;
}

export interface CatererBusiness {
  id: string;
  name: string;
  specialty: string;
  neighborhood: string;
  priceRange: string;
  verified: boolean;
  accentColor: string;
  image?: string;
}

export interface VenueOption {
  id: string;
  name: string;
  location: string;
  capacity: string;
  vibe: string;
  image: string;
}

export interface ContactPerson {
  id: string;
  name: string;
  relation: string;
  initials: string;
  bgTint: string;
}
