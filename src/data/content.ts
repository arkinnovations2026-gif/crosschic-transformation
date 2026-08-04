import { ServiceItem, GalleryItem, TestimonialItem, FAQItem } from '../types';

export const HERO_TEXT = {
  headline: "Become The Version You've Always Dreamed Of",
  subheading: "India's Premium Private Crossdressing Transformation Experience.",
  tagline: "100% Confidential • High-Fashion Showroom Atmosphere • Bespoke Artistry",
  whatsappNumber: "+919876543210",
  discreetWhatsAppMessage: "Hello Cross Chic Studio, I would like to make a private & confidential inquiry regarding your transformation services.",
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "srv-full-makeover",
    title: "Complete Transformation",
    subtitle: "The Signature Royal Makeover Experience",
    description: "An immersive 4 to 6 hour private transformation encompassing full facial contouring, HD airbrush makeup, wig sculpting, corset waist cinching, and couture styling.",
    duration: "4 - 6 Hours Private Suite",
    price: "Custom Package / On Request",
    category: "vip",
    badge: "Most Popular",
    features: [
      "Private air-conditioned luxury vanity suite with discreet entrance",
      "Skin preparation & deep hydration therapy",
      "Pro HD airbrush & facial feminization contouring",
      "Bespoke wig selection, lace blending & custom heat styling",
      "Full outfit coordination with jewelry & heel posture alignment",
      "Private high-fashion portrait session with digital proof delivery",
      "Discreet removal kit or luxury evening departure setup"
    ],
    recommendedFor: "First-time dreamers or clients seeking a complete, high-fashion feminine metamorphosis."
  },
  {
    id: "srv-makeup-pro",
    title: "Professional Makeup Artistry",
    subtitle: "High-Definition Feminine Contouring",
    description: "Expert makeup art specifically tailored for bone structure feminization, shadow concealment, eye accentuation, and glowing skin tone perfection.",
    duration: "2 Hours Private Suite",
    price: "Bespoke Tier",
    category: "makeover",
    features: [
      "Precision beard-shadow color correction & 18-hr HD longevity",
      "Optical eyebrow reshaping & lash extensions",
      "Lip volume accentuation & cheekbone elevation highlighting",
      "Custom skin undertone matching using Dior & Charlotte Tilbury products",
      "Take-home touchup consultation"
    ],
    recommendedFor: "Clients wanting camera-ready or event-ready flawless makeup."
  },
  {
    id: "srv-wig-sculpting",
    title: "Wig Styling & Lace Blending",
    subtitle: "Custom Hair Sculpting & Realism",
    description: "Custom fitting, lace front trimming, hair line customization, and scalp blending for an indistinguishable, natural feminine hair look.",
    duration: "1.5 Hours",
    price: "Bespoke Tier",
    category: "styling",
    features: [
      "Custom lace-front wig fitting and cap sizing",
      "Scalp bleaching & realistic hairline pluck customization",
      "Heat styling (sleek straight, soft glam waves, or voluminous curls)",
      "Maintenance & storage guidelines provided privately"
    ],
    recommendedFor: "Achieving flawless hair realism suited to your facial symmetry."
  },
  {
    id: "srv-wardrobe-styling",
    title: "Wardrobe & Silhouette Styling",
    subtitle: "Couture Fitting & Corsetry",
    description: "Access to our curated luxury showroom featuring evening gowns, silk sarees, chic casual wear, body-shaping corsets, and high heels.",
    duration: "2 Hours",
    price: "Bespoke Tier",
    category: "styling",
    features: [
      "Sizing & silhouette sculpting with breast forms & waist cinchers",
      "Access to designer gowns, Indian royal drapes, and western chic",
      "High heel comfort walking & feminine posture coaching",
      "Color analysis suited to your skin tones"
    ],
    recommendedFor: "Crafting the perfect silhouette and discovering your personal feminine style."
  },
  {
    id: "srv-photography",
    title: "Editorial Photography",
    subtitle: "Private High-Fashion Portraiture",
    description: "A confidential photoshoot in our luxury light-controlled studio. All photos edited professionally and delivered via password-encrypted link.",
    duration: "2 Hours Session",
    price: "Bespoke Tier",
    category: "vip",
    features: [
      "Professional studio lighting and cinematic set styling",
      "Pose guidance to flatter feminine angles and poise",
      "15 High-resolution retouched digital portraits",
      "Self-destructing or encrypted cloud delivery link options"
    ],
    recommendedFor: "Capturing timeless, breathtaking memories of your true self."
  },
  {
    id: "srv-consultation",
    title: "Private Confidential Consultation",
    subtitle: "One-on-One Discovery Session",
    description: "An intimate, non-judgmental discussion to explore your desires, answer questions, plan your transformation roadmap, and try options.",
    duration: "1 Hour (In-Person / Virtual)",
    price: "Complimentary with Booking",
    category: "consultation",
    features: [
      "100% confidential discussion with our senior image director",
      "Wig and fabric texture touch & feel session",
      "Discreet scheduling and privacy blueprint planning",
      "Zero obligation to book further services"
    ],
    recommendedFor: "Anyone taking their first steps towards crossdressing exploration."
  },
  {
    id: "srv-pan-india",
    title: "Pan India Private Visits",
    subtitle: "Doorstep / Luxury Hotel Suite Transformation",
    description: "Our mobile elite artist team travels across India (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai, Pune) to your private hotel suite or residence.",
    duration: "Full Day / Multi-Day",
    price: "VIP Travel Package",
    category: "vip",
    badge: "Discreet Travel",
    features: [
      "Full studio equipment brought discreetly in unmarked luggage",
      "Hotel or private residence setup across major Indian cities",
      "Total privacy protection with NDA options available",
      "Complete outfit, wig, makeup, and photography setup on location"
    ],
    recommendedFor: "Outstation clients seeking privacy in their home city or luxury staycation."
  },
  {
    id: "srv-luxury-experience",
    title: "The Ultimate Diva Experience",
    subtitle: "Full Day Luxury Pampering & Fine Dining Setup",
    description: "An extraordinary all-day luxury retreat. High tea, multi-look transformations, high-fashion photography, and private evening elegance.",
    duration: "8 Hours Luxury Retreat",
    price: "Ultra VIP",
    category: "vip",
    features: [
      "Exclusive entire-studio lock-out (no other guests permitted)",
      "3 Distinct look transformations (Casual Chic, Glamour Cocktail, Royal Saree)",
      "Gourmet refreshments, champagne/beverage service",
      "Complete digital photo album & keepsake luxury box"
    ],
    recommendedFor: "The pinnacle of luxury indulgence and dream fulfillment."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Rose Gold Evening Elegance",
    category: "evening",
    beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    afterImage: "/src/assets/images/gallery_transformation_dress_1785854689630.jpg",
    description: "Complete facial contouring, lace-front wig sculpting, and bespoke rose gold embellished gown.",
    location: "Studio VIP Suite"
  },
  {
    id: "gal-2",
    title: "Royal Indian Velvet Saree",
    category: "bridal",
    beforeImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    description: "Traditional royal drape, kundan jewelry styling, HD bridal makeup with deep crimson lip.",
    location: "Mumbai Private Suite"
  },
  {
    id: "gal-3",
    title: "Sleek Metropolitan Glamour",
    category: "diva",
    beforeImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    description: "High-contrast editorial makeup, dark chestnut wave wig, tailored velvet blazer cocktail dress.",
    location: "Delhi NCR Studio"
  },
  {
    id: "gal-4",
    title: "Soft Silk Pastel Afternoon",
    category: "casual",
    beforeImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    description: "Subtle glowing daytime makeup, natural honey-blonde shoulder bob, floral silk wrap dress.",
    location: "Bengaluru Private Visit"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    alias: "Aaradhya (P. K.)",
    location: "Delhi NCR",
    rating: 5,
    serviceUsed: "The Signature Complete Transformation",
    quote: "Stepping into Cross Chic felt like entering a secret sanctuary in Paris. For the first time in my 34 years, I looked in the mirror and saw the woman I've carried in my heart. The level of respect, privacy, and artistic brilliance is unmatched anywhere in India.",
    date: "Verified Visit • May 2026",
    verifiedPrivacy: true
  },
  {
    id: "test-2",
    alias: "Rhea (S. M.)",
    location: "Mumbai",
    rating: 5,
    serviceUsed: "Pan India Hotel Suite Visit",
    quote: "I was extremely anxious about privacy, but their team handled everything with absolute discretion. Unmarked bags, discreet booking name, and the makeup was so flawless I wept with joy. Truly world-class experience.",
    date: "Verified Visit • June 2026",
    verifiedPrivacy: true
  },
  {
    id: "test-3",
    alias: "Nisha (V. R.)",
    location: "Bengaluru",
    rating: 5,
    serviceUsed: "Professional Makeup & Photography",
    quote: "The team treats you like a celebrity guest at a Dior salon. The wig blending was so seamless nobody could tell. The photography photos given to me via private encrypted drive are my most prized possession.",
    date: "Verified Visit • July 2026",
    verifiedPrivacy: true
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "privacy",
    question: "How do you guarantee 100% confidentiality and privacy?",
    answer: "Privacy is our highest core priority. Our studio is located in an exclusive, high-security building with private underground parking and direct elevator access. Appointments are scheduled with generous time gaps so no two clients ever cross paths. Furthermore, all communications use end-to-end encryption, and billing appears as discreet consultancy services with no mention of crossdressing."
  },
  {
    id: "faq-2",
    category: "experience",
    question: "This is my very first time crossdressing. Will I feel comfortable?",
    answer: "Absolutely. Over 60% of our clients are first-timers. Our lead stylists and makeup artists are compassionate, non-judgmental professionals with years of specialized experience. You will be welcomed into a warm, luxurious environment where your comfort and dreams are nurtured."
  },
  {
    id: "faq-3",
    category: "travel",
    question: "Do you travel to other cities like Mumbai, Bengaluru, Hyderabad, or Kolkata?",
    answer: "Yes! Our 'Pan India Private Visit' service brings our entire transformation studio directly to your private hotel suite or residence anywhere in India. Our team travels in unmarked attire with discreet luxury luggage."
  },
  {
    id: "faq-4",
    category: "styling",
    question: "What should I bring or prepare before my appointment?",
    answer: "You only need to bring yourself! We provide everything: skin prep, beard-shadow color correction makeup, lace-front wigs, jewelry, high heels (sizes 6 to 12 available), body contouring corsets, and dresses. If you wish to bring personal outfits or footwear, you are welcome to do so."
  },
  {
    id: "faq-5",
    category: "privacy",
    question: "Will my photos ever be posted online or used publicly?",
    answer: "NEVER. We have a zero-tolerance policy regarding client imagery. All photos taken during your session belong exclusively to you and are delivered through a password-protected, self-destructing link or loaded directly onto your private USB drive. We never post client images without explicit, written, signed consent."
  },
  {
    id: "faq-6",
    category: "experience",
    question: "Can I use an alias name for booking?",
    answer: "Yes! You can use your chosen feminine name or any alias during all interactions with us. We never ask for government IDs unless required for hotel entry during outstation visits."
  }
];

export const SECURITY_BADGES = [
  { title: "100% Private Studio", subtitle: "Isolated VIP Suite with Private Direct Elevator", icon: "ShieldCheck" },
  { title: "Encrypted Data Retention", subtitle: "Zero public photo publishing without written consent", icon: "Lock" },
  { title: "Discreet Billing & Communications", subtitle: "No sensitive keywords on invoices or notifications", icon: "FileText" },
  { title: "Pan-India Discreet Travel", subtitle: "Unmarked luggage & private suite setups nationwide", icon: "MapPin" }
];
