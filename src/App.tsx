import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollStory } from './components/ScrollStory';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { SecurityPrivacySection } from './components/SecurityPrivacySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { BookingModal } from './components/BookingModal';
import { AIChatConcierge } from './components/AIChatConcierge';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [policyType, setPolicyType] = useState('privacy');

  const handleOpenBooking = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setBookingModalOpen(true);
  };

  const handleOpenPrivacyModal = (type = 'privacy') => {
    setPolicyType(type);
    setPrivacyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#090909] text-slate-100 font-sans selection:bg-[#B76E79]/30 selection:text-[#F8D9E0] relative overflow-x-hidden">
      {/* Top Glass Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenAIChat={() => setAiChatOpen(true)}
        onOpenPrivacyModal={() => handleOpenPrivacyModal('privacy')}
      />

      {/* Main Sections */}
      <main className="relative z-10 space-y-0">
        {/* Hero Section with 3D Mannequin & Ambient Studio */}
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenAIChat={() => setAiChatOpen(true)}
        />

        {/* Cinematic Scroll Story (Scenes 1-4) */}
        <ScrollStory
          onOpenBooking={() => handleOpenBooking()}
          onOpenAIChat={() => setAiChatOpen(true)}
        />

        {/* Services & Offerings Section */}
        <ServicesSection
          onOpenBooking={(title) => handleOpenBooking(title)}
        />

        {/* Gallery & Interactive Before/After Showcase */}
        <GallerySection />

        {/* Security & Confidentiality Framework */}
        <SecurityPrivacySection
          onOpenPrivacyModal={() => handleOpenPrivacyModal('privacy')}
        />

        {/* Testimonials & Reflections */}
        <TestimonialsSection />

        {/* FAQ Accordion */}
        <FAQSection />
      </main>

      {/* Luxury Footer */}
      <Footer
        onOpenPrivacyModal={(type) => handleOpenPrivacyModal(type)}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Modals & Slide-over Drawers */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedService={preselectedService}
      />

      <AIChatConcierge
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
      />

      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        initialTab={policyType}
      />

      {/* Granular Cookie Consent Banner */}
      <CookieConsentBanner />
    </div>
  );
}
