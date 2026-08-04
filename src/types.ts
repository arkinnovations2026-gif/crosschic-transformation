export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  price: string;
  features: string[];
  recommendedFor: string;
  category: 'makeover' | 'styling' | 'consultation' | 'vip';
  badge?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'evening' | 'casual' | 'diva' | 'bridal';
  beforeImage: string;
  afterImage: string;
  description: string;
  location: string;
}

export interface TestimonialItem {
  id: string;
  alias: string;
  location: string;
  rating: number;
  serviceUsed: string;
  quote: string;
  date: string;
  verifiedPrivacy: boolean;
}

export interface FAQItem {
  id: string;
  category: 'privacy' | 'experience' | 'travel' | 'styling';
  question: string;
  answer: string;
}

export interface BookingFormData {
  aliasName: string;
  realNameOptional: string;
  contactMethod: 'whatsapp' | 'email' | 'call';
  contactValue: string;
  preferredCity: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  isPanIndiaTravel: boolean;
  isAnonymousInquiry: boolean;
  specialRequests: string;
  privacyConsentAccepted: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
